import { NextResponse } from "next/server";

export const POST = async (request: Request) => {
  try {
    const data = await request.json();

    // Basic server-side validation
    const allowedPropertyTypes = [
      "Einfamilienhaus",
      "Mehrfamilienhaus",
      "Gewerbeimmobilie",
    ];
    const allowedDirections = ["Süd", "West", "Ost", "Nord", "Keine Angabe"];
    const allowedRoofAges = [
      "Unter 5 Jahre",
      "5–15 Jahre",
      "Über 15 Jahre",
      "Keine Angabe",
    ];
    const allowedConsumption = [
      "Unter 3.000 kWh",
      "3.000–5.000 kWh",
      "Über 5.000 kWh",
      "Keine Angabe",
    ];
    const allowedInterest = ["Ja", "Nein", "Weiß nicht"];

    if (!data)
      return NextResponse.json({ error: "No payload" }, { status: 400 });

    if (!allowedPropertyTypes.includes(data.propertyType))
      return NextResponse.json(
        { error: "Invalid propertyType" },
        { status: 400 }
      );
    if (
      !Array.isArray(data.directions) ||
      data.directions.some((d: string) => !allowedDirections.includes(d))
    )
      return NextResponse.json(
        { error: "Invalid directions" },
        { status: 400 }
      );
    if (!allowedRoofAges.includes(data.roofAge))
      return NextResponse.json({ error: "Invalid roofAge" }, { status: 400 });
    if (!allowedConsumption.includes(data.consumption))
      return NextResponse.json(
        { error: "Invalid consumption" },
        { status: 400 }
      );
    if (!allowedInterest.includes(data.moreInterest))
      return NextResponse.json(
        { error: "Invalid moreInterest" },
        { status: 400 }
      );

    // Simulate processing and return random yes/no
    const outcome = Math.random() > 0.5 ? "success" : "failure";

    return NextResponse.json({ outcome });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
};
