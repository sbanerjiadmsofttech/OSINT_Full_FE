import { NextRequest, NextResponse } from "next/server";

export async function POST(req) {
  try {
    const requestBody = await req.json();
    const reportUrl = `${req.nextUrl.origin}/report?sessionId=${requestBody.sessionId}&searchQuery=${requestBody.searchQuery}&inputType=${requestBody.inputType}&useCases=${requestBody.useCases}`;
    const isDev = process.env.NODE_ENV === "development";

    // requestBody.reportUrl = isDev
    //   ? `https://osint-dev-new.vercel.app/report?sessionId=${requestBody.sessionId}&searchQuery=${requestBody.searchQuery}&inputType=${requestBody.inputType}&useCases=${requestBody.useCases}`
    //   : reportUrl;

    // Fetch API call
    const apiUrl = process.env.REPORT_API;
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId: requestBody.sessionId,
        usecases: requestBody.useCases,
      }),
    };
    const fetchResponse = await fetch(
      apiUrl + "/generateDashboardPdf",
      options,
    );

    const data = await fetchResponse.json();
    // console.log(data);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}
