import { Router } from "express";
import { z } from "zod";
import { supabase } from "../lib/supabase.js";

export const patientsRouter = Router();

const createPatientSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  documentNumber: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional()
});

patientsRouter.get("/", async (_req, res, next) => {
  try {
    if (!supabase) {
      res.json({ data: [], source: "mock" });
      return;
    }

    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json({ data, source: "supabase" });
  } catch (error) {
    next(error);
  }
});

patientsRouter.post("/", async (req, res, next) => {
  try {
    const input = createPatientSchema.parse(req.body);

    if (!supabase) {
      res.status(201).json({
        data: {
          id: "mock-patient-id",
          ...input,
          status: "active",
          createdAt: new Date().toISOString()
        },
        source: "mock"
      });
      return;
    }

    const { data, error } = await supabase
      .from("patients")
      .insert({
        first_name: input.firstName,
        last_name: input.lastName,
        document_number: input.documentNumber,
        phone: input.phone,
        email: input.email,
        status: "active"
      })
      .select("*")
      .single();

    if (error) throw error;

    res.status(201).json({ data, source: "supabase" });
  } catch (error) {
    next(error);
  }
});
