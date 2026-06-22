import { NextRequest } from "next/server";
import { z } from "zod";
import { requirePermission } from "@/lib/core/session";
import { ok, handleError } from "@/lib/api/respond";
import { listEntranceExamPapers, saveEntranceExamPaper } from "@/lib/services/academics.service";

export const dynamic = "force-dynamic";

/** GET /api/admissions/entrance-exams — Fetch all entrance exam papers */
export async function GET() {
  try {
    const user = await requirePermission("student.view");
    const papers = await listEntranceExamPapers(user);
    return ok({ papers });
  } catch (err) {
    return handleError(err);
  }
}

/** POST /api/admissions/entrance-exams — Upload/save an entrance exam paper */
export async function POST(req: NextRequest) {
  try {
    const user = await requirePermission("academics.manage");
    const body = await req.json().catch(() => ({}));
    
    const input = z.object({
      classLevel: z.string().min(1, "Please specify the class level."),
      fileUrl: z.string().url("Valid scan URL required."),
      fileName: z.string().min(2, "Filename required."),
    }).parse(body);

    const result = await saveEntranceExamPaper(user, input);
    return ok(result);
  } catch (err) {
    return handleError(err);
  }
}
