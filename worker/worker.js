export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response('Not Found', { status: 404 });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    const TK = env.TK;  // Bot Token
    const CI = env.CI;   // Chat ID
    const BASE = `https://api.telegram.org/bot${TK}`;

    try {
      const body = await request.json();

      let telegramUrl = '';
      let payload = {};

      switch (path) {
        case '/s': // Send message
          telegramUrl = `${BASE}/sendMessage`;
          payload = {
            chat_id: CI,
            text: body.text,
            parse_mode: body.parse_mode || 'HTML'
          };
          if (body.reply_to_message_id) {
            payload.reply_to_message_id = body.reply_to_message_id;
          }
          break;

        case '/e': // Edit message
          telegramUrl = `${BASE}/editMessageText`;
          payload = {
            chat_id: CI,
            message_id: body.message_id,
            text: body.text,
            parse_mode: body.parse_mode || 'HTML'
          };
          break;

        case '/d': // Delete message
          telegramUrl = `${BASE}/deleteMessage`;
          payload = {
            chat_id: CI,
            message_id: body.message_id
          };
          break;

        default:
          return new Response(JSON.stringify({ ok: false, error: 'Unknown route' }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' }
          });
      }

      const response = await fetch(telegramUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      return new Response(JSON.stringify(data), {
        status: response.status,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });

    } catch (err) {
      return new Response(JSON.stringify({ ok: false, error: 'Internal error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
};
