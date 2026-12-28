import { isSupabaseConfigured, supabase } from './supabase.js';

export async function submitContact({ name, email, projectType, message }) {
  if (!isSupabaseConfigured) {
    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(
      'Name: ' + name + '\nEmail: ' + email + '\nProject type: ' + projectType + '\n\n' + message
    );
    window.location.href = 'mailto:amankushwaha010805@gmail.com?subject=' + subject + '&body=' + body;
    return { ok: true, mode: 'mailto' };
  }
  const { error } = await supabase.from('contact_messages').insert({
    name,
    email,
    project_type: projectType,
    message
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true, mode: 'supabase' };
}