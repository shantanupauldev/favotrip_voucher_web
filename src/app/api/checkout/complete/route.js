import { NextResponse } from "next/server";
import { getFinalData, resetCheckoutForm } from "@/lib/checkoutSession";
import dayjs from "dayjs";
import axios from "axios";

const PAY_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function GET() {
  try {
    const finalData = await getFinalData();

    if (!finalData) {
      return NextResponse.json({ ok: false, error: "No voucher session found" });
    }

    const voucher = finalData.voucher;
    const pax = finalData.pax;

    if (!voucher || !voucher.code) {
      return NextResponse.json({ ok: false, error: "Missing voucher data" });
    }

    const payload = {
      campaign_name: voucher.data?.name ?? "",
      pax_name: pax.name,
      amount: Number(voucher.data?.selling_price) || 0,
      valid_from: voucher.data?.valid_from,
      valid_until: voucher.data?.valid_until,
      voucher_id: voucher.data?.voucher_id,
      code: voucher.code,
      email: pax.email,
      deals_id: voucher.data?.deals_id,
      payment_date: dayjs().format("YYYY-MM-DD"),
    };


    await axios.post(`${PAY_URL}/deals/voucher-transaction`, payload);


    await resetCheckoutForm();

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
