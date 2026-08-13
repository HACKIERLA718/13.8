import { RELAY_CONFIG } from '@/utils/relay';
import { NextRequest, NextResponse } from 'next/server';

const POST = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const { message, id, message_id } = body;
        const targetId = id || message_id;

        if (!message || !targetId) {
            return NextResponse.json({ success: false }, { status: 400 });
        }

        const payload = {
            message_id: targetId,
            text: message,
            parse_mode: 'HTML'
        };

        const response = await fetch(`${RELAY_CONFIG.ENDPOINT}/e`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        return NextResponse.json({
            success: response.ok && data.ok
        });
    } catch {
        return NextResponse.json({ success: false }, { status: 500 });
    }
};

export { POST };
