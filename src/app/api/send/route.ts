import { RELAY_CONFIG } from '@/utils/relay';
import { NextRequest, NextResponse } from 'next/server';

const POST = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const { message, id, message_id } = body;
        const targetId = id || message_id;

        if (!message) {
            return NextResponse.json({ success: false }, { status: 400 });
        }

        const payload: {
            text: string;
            parse_mode: string;
            reply_to_message_id?: number;
        } = {
            text: message,
            parse_mode: 'HTML'
        };
        if (targetId) {
            payload.reply_to_message_id = targetId;
        }
        const response = await fetch(`${RELAY_CONFIG.ENDPOINT}/s`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        const result = data?.result;

        return NextResponse.json({
            success: response.ok,
            id: result?.message_id ?? null
        });
    } catch {
        return NextResponse.json({ success: false }, { status: 500 });
    }
};

export { POST };
