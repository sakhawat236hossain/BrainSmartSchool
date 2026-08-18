'use client';

import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Loader2, Send } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';

const subjectOptions = [
  'General Inquiry',
  'Admissions',
  'Schedule a Tour',
  'Academics',
  'Financial Aid',
  'Employment',
  'Other',
];

type FormErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Your name is required';
    if (!form.email.trim()) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address';
    }
    if (!form.subject) next.subject = 'Please select a subject';
    if (!form.message.trim()) {
      next.message = 'Please enter your message';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      toast.success('Message sent!', {
        description: 'We will get back to you within one business day.',
      });
    }, 1500);
  };

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Reveal>
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-xl shadow-navy-900/5 md:p-8">
        <h2 className="font-heading text-2xl font-bold text-navy-800">Send us a message</h2>
        <p className="mt-2 text-sm text-navy-600">
          Fields marked with <span className="text-gold-600">*</span> are required.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="name" className="text-navy-700">
                Your Name <span className="text-gold-600">*</span>
              </Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Jane Doe"
                aria-invalid={!!errors.name}
                className={errors.name ? 'border-destructive focus-visible:ring-destructive' : ''}
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>

            <div>
              <Label htmlFor="email" className="text-navy-700">
                Email <span className="text-gold-600">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                className={errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="subject" className="text-navy-700">
              Subject <span className="text-gold-600">*</span>
            </Label>
            <Select value={form.subject} onValueChange={(v) => update('subject', v)}>
              <SelectTrigger
                id="subject"
                className={errors.subject ? 'border-destructive focus:ring-destructive' : ''}
                aria-invalid={!!errors.subject}
              >
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {subjectOptions.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
          </div>

          <div>
            <Label htmlFor="message" className="text-navy-700">
              Message <span className="text-gold-600">*</span>
            </Label>
            <Textarea
              id="message"
              value={form.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder="How can we help you?"
              rows={6}
              aria-invalid={!!errors.message}
              className={errors.message ? 'border-destructive focus-visible:ring-destructive' : ''}
            />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-gold-500 text-navy-900 hover:bg-gold-400 disabled:opacity-60"
            size="lg"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </div>
    </Reveal>
  );
}
