import { Router } from "express";
import Lead from "../models/Lead.js";
import authenticate from "../middleware/authenticate.js";

const router = Router();
router.use(authenticate);

router.post("/", async (req, res) => {
  try {
    const { name, mobile, course, source, nextFollowUpAt } = req.body;

    if (!name?.trim() || !mobile || !course?.trim()) {
      return res.status(400).json({
        message: "Name, mobile and course are required",
      });
    }

    const cleanMobile = mobile.replace(/\D/g, "");

    if (!/^\d{10}$/.test(cleanMobile)) {
      return res.status(400).json({
        message: "Enter a valid 10-digit mobile number",
      });
    }

    const existingLead = await Lead.findOne({ mobile: cleanMobile });

    if (existingLead) {
      return res.status(409).json({
        message: "A lead with this mobile number already exists",
      });
    }

    const lead = await Lead.create({
      name: name.trim(),
      mobile: cleanMobile,
      course: course.trim(),
      source: source?.trim() || "Other",
      nextFollowUpAt,
    });

    res.status(201).json(lead);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A lead with this mobile number already exists",
      });
    }

    res.status(500).json({ message: "Could not create lead" });
  }
});

router.get("/", async (req, res) => {
  try {
    const { search, status, source, from, to } = req.query;

    const filter = {
      isDeleted: { $ne: true },
    };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { mobile: { $regex: search, $options: "i" } },
        { course: { $regex: search, $options: "i" } },
        { source: { $regex: search, $options: "i" } },
      ];
    }

    if (status) filter.status = status;
    if (source) filter.source = { $regex: source, $options: "i" };

    if (from || to) {
  filter.createdAt = {};

  if (from) {
    const fromDate = new Date(`${from}T00:00:00`);
    filter.createdAt.$gte = fromDate;
  }

  if (to) {
    const dayAfterTo = new Date(`${to}T00:00:00`);
    dayAfterTo.setDate(dayAfterTo.getDate() + 1);
    filter.createdAt.$lt = dayAfterTo;
  }
}

    const leads = await Lead.find(filter).sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.get("/follow-ups", async (req, res) => {
  try {
    const now = new Date();
    const { type } = req.query;

    const filter = {
      isDeleted: { $ne: true },
      nextFollowUpAt: { $ne: null },
    };

    if (type === "overdue") {
      filter.nextFollowUpAt.$lt = now;
    } else if (type === "upcoming") {
      filter.nextFollowUpAt.$gte = now;
    }

    const leads = await Lead.find(filter).sort({ nextFollowUpAt: 1 });

    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.get("/reports", async (req, res) => {
  try {
    const { period } = req.query;
    const now = new Date();
    const startDate = new Date(now);

    if (period === "daily") {
      startDate.setHours(0, 0, 0, 0);
    } else if (period === "weekly") {
      const daysFromMonday = (startDate.getDay() + 6) % 7;
      startDate.setDate(startDate.getDate() - daysFromMonday);
      startDate.setHours(0, 0, 0, 0);
    } else if (period === "monthly") {
      startDate.setDate(1);
      startDate.setHours(0, 0, 0, 0);
    } else {
      return res.status(400).json({
        message: "Use period=daily, weekly or monthly",
      });
    }

    const leads = await Lead.find({
      isDeleted: { $ne: true },
      createdAt: { $gte: startDate, $lte: now },
    });

    const convertedLeads = leads.filter(
      (lead) => lead.status === "Converted"
    ).length;

    const sourceAnalysis = {};

    for (const lead of leads) {
      const source = lead.source || "Other";
      sourceAnalysis[source] = (sourceAnalysis[source] || 0) + 1;
    }

    const conversionPercentage =
      leads.length === 0
        ? 0
        : Number(((convertedLeads / leads.length) * 100).toFixed(2));

    res.json({
      period,
      totalLeads: leads.length,
      convertedLeads,
      conversionPercentage,
      sourceAnalysis,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const lead = await Lead.findOne({
      _id: req.params.id,
      isDeleted: { $ne: true },
    });

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(lead);
  } catch (error) {
    res.status(400).json({ message: "Invalid lead ID" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const lead = await Lead.findOne({
      _id: req.params.id,
      isDeleted: { $ne: true },
    });

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    const { name, mobile, course, source, status, nextFollowUpAt } = req.body;

    if (name !== undefined && !name.trim()) {
      return res.status(400).json({ message: "Name cannot be empty" });
    }

    if (course !== undefined && !course.trim()) {
      return res.status(400).json({ message: "Course cannot be empty" });
    }

    if (mobile !== undefined) {
      const cleanMobile = mobile.replace(/\D/g, "");

      if (!/^\d{10}$/.test(cleanMobile)) {
        return res.status(400).json({
          message: "Enter a valid 10-digit mobile number",
        });
      }

      const duplicate = await Lead.findOne({
        mobile: cleanMobile,
        _id: { $ne: lead._id },
      });

      if (duplicate) {
        return res.status(409).json({
          message: "A lead with this mobile number already exists",
        });
      }

      lead.mobile = cleanMobile;
    }

    if (name !== undefined) lead.name = name.trim();
    if (course !== undefined) lead.course = course.trim();
    if (source !== undefined) lead.source = source.trim();
    if (nextFollowUpAt !== undefined) lead.nextFollowUpAt = nextFollowUpAt;

    if (status && status !== lead.status) {
      lead.history.push({
        method: "Other",
        note: `Status changed from ${lead.status} to ${status}`,
      });
      lead.status = status;
    }

    await lead.save();
    res.json(lead);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A lead with this mobile number already exists",
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid lead ID" });
    }

    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, isDeleted: { $ne: true } },
      { isDeleted: true },
      { new: true }
    );

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({ message: "Lead deleted", leadId: lead._id });
  } catch (error) {
    res.status(400).json({ message: "Invalid lead ID" });
  }
});
router.post("/:id/interactions", async (req, res) => {
  try {
    const { method, note, followUpAt } = req.body;

    const lead = await Lead.findOne({
      _id: req.params.id,
      isDeleted: { $ne: true },
    });

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    lead.history.push({
      method,
      note,
      followUpAt,
    });

    if (followUpAt) {
      lead.nextFollowUpAt = followUpAt;
    }

    await lead.save();

    res.status(201).json({
      message: "Interaction added",
      lead,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.get("/dashboard/summary", async (req, res) => {
  try {
    const activeLeads = { isDeleted: { $ne: true } };
    const now = new Date();

    const totalLeads = await Lead.countDocuments(activeLeads);
    const newLeads = await Lead.countDocuments({
      ...activeLeads,
      status: "New",
    });
    const interestedLeads = await Lead.countDocuments({
      ...activeLeads,
      status: "Interested",
    });
    const convertedLeads = await Lead.countDocuments({
      ...activeLeads,
      status: "Converted",
    });
    const lostLeads = await Lead.countDocuments({
      ...activeLeads,
      status: "Lost",
    });
    const pendingFollowUps = await Lead.countDocuments({
      ...activeLeads,
      nextFollowUpAt: { $gte: now },
    });
    const upcomingFollowUps = await Lead.find({
      ...activeLeads,
      nextFollowUpAt: { $gte: now },
    })
      .sort({ nextFollowUpAt: 1 })
      .limit(5);

    res.json({
      totalLeads,
      newLeads,
      interestedLeads,
      pendingFollowUps,
      convertedLeads,
      lostLeads,
      upcomingFollowUps,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;