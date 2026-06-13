"use server"; 
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendInviteEmail(email: string, boardName: string) {
  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: [email],
      subject: `You've been invited to ${boardName}!`,
      html: `
        <h1>You're invited!</h1>
        <p>You have been added to the board: <strong>${boardName}</strong></p>
        <p>Click here to join the workspace.</p>
      `
    });
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
}