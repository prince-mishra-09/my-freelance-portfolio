import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function POST(request) {
  try {
    const data = await request.json();
    const { 
      name, 
      email, 
      phone, 
      service, 
      budget, 
      businessType, 
      details, 
      honeypot 
    } = data;

    // 1. Spam Protection (Honeypot)
    if (honeypot && honeypot.trim() !== '') {
      // Silently discard spam bot submissions
      return NextResponse.json({ success: true, message: 'Message processed.' });
    }

    // 2. Server-side validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!email || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!phone || phone.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit WhatsApp or phone number.' },
        { status: 400 }
      );
    }

    // 3. Format Indian Phone Number for easy WhatsApp calling/reply
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const formattedPhone = cleanPhone.length === 10 ? `+91 ${cleanPhone}` : phone;
    const whatsappLink = `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}`;

    // 4. Check if Resend is configured
    if (!resend) {
      console.warn('RESEND_API_KEY is not configured in environment variables.');
      return NextResponse.json({
        success: true,
        mock: true,
        message: 'Inquiry received. (Email provider key pending configuration).'
      });
    }

    // 5. Construct Clean HTML Email
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111; max-width: 600px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 24px;">
        <h2 style="color: #0C0D0C; margin-top: 0;">New Project Inquiry — xwaked<span style="color: #84CC16;">.</span></h2>
        <p>A new potential client submitted an inquiry on <strong>xwaked.com</strong>:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; width: 140px;">Client Name:</td>
            <td style="padding: 10px 0;">${name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">WhatsApp / Phone:</td>
            <td style="padding: 10px 0;">
              <a href="${whatsappLink}" style="color: #25D366; font-weight: bold; text-decoration: none;">
                ${formattedPhone} (Open in WhatsApp &rarr;)
              </a>
            </td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Email:</td>
            <td style="padding: 10px 0;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Service Needed:</td>
            <td style="padding: 10px 0;">${service || 'General Website'}</td>
          </tr>
          ${businessType ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Business Industry:</td>
            <td style="padding: 10px 0;">${businessType}</td>
          </tr>` : ''}
          ${budget ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Approx. Budget:</td>
            <td style="padding: 10px 0;">${budget}</td>
          </tr>` : ''}
        </table>

        <div style="background-color: #f7f7f5; border-radius: 6px; padding: 16px; margin-top: 16px;">
          <h4 style="margin-top: 0; margin-bottom: 8px;">Project Details / Client Note:</h4>
          <p style="margin: 0; white-space: pre-wrap;">${details || 'No specific notes provided.'}</p>
        </div>

        <p style="font-size: 12px; color: #777; margin-top: 24px; border-top: 1px solid #eee; padding-top: 12px;">
          Submitted at ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST · XWAKED Portfolio
        </p>
      </div>
    `;

    // 6. Send the email using Resend
    const { data: resendData, error } = await resend.emails.send({
      from: 'Xwaked Portfolio <onboarding@resend.dev>',
      to: ['mrprimi91@gmail.com'],
      subject: `New Lead: ${name} (${service || 'Website Project'})`,
      html: htmlContent,
      replyTo: email,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: resendData });
  } catch (error) {
    console.error('Server Contact Error:', error);
    return NextResponse.json(
      { error: 'Server error processing your request. Please message directly on WhatsApp.' },
      { status: 500 }
    );
  }
}
