import { NextResponse } from "next/server";
import { listQuestions, submitFeedback } from "@/lib/queries";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      groupId?: number;
      answers?: { questionId: number; answerText: string }[];
    };

    const groupId = Number(body.groupId);
    if (!Number.isInteger(groupId) || groupId <= 0) {
      return NextResponse.json(
        { error: "يرجى اختيار المجموعة" },
        { status: 400 },
      );
    }

    const questions = await listQuestions();
    const questionIds = new Set(questions.map((q) => q.id));
    const answers = Array.isArray(body.answers) ? body.answers : [];

    if (answers.length === 0) {
      return NextResponse.json(
        { error: "يرجى الإجابة على الأسئلة" },
        { status: 400 },
      );
    }

    const cleaned: { questionId: number; answerText: string }[] = [];
    for (const item of answers) {
      const questionId = Number(item.questionId);
      const answerText = String(item.answerText ?? "").trim();
      if (!questionIds.has(questionId)) {
        return NextResponse.json(
          { error: "سؤال غير صالح" },
          { status: 400 },
        );
      }
      if (answerText.length < 2 || answerText.length > 2000) {
        return NextResponse.json(
          { error: "يرجى كتابة إجابة مناسبة لكل سؤال" },
          { status: 400 },
        );
      }
      cleaned.push({ questionId, answerText });
    }

    const missing = questions.some(
      (q) => !cleaned.find((a) => a.questionId === q.id),
    );
    if (missing) {
      return NextResponse.json(
        { error: "يرجى الإجابة على جميع الأسئلة" },
        { status: 400 },
      );
    }

    const submissionId = await submitFeedback(groupId, cleaned);
    return NextResponse.json({ ok: true, submissionId });
  } catch {
    console.error("feedback submit failed");
    return NextResponse.json(
      { error: "تعذر حفظ التقييم، حاول مرة أخرى" },
      { status: 500 },
    );
  }
}
