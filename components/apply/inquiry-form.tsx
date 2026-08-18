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

const gradeOptions = [
  'Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
  'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12',
];

type FormErrors = {
  studentName?: string;
  grade?: string;
  parentName?: string;
  email?: string;
  phone?: string;
  message?: string;
};

export function InquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [form, setForm] = useState({
    studentName: '',
    grade: '',
    parentName: '',
    email: '',
    phone: '',
    message: '',
  });

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.studentName.trim()) next.studentName = 'Student name is required';
    if (!form.grade) next.grade = 'Please select a grade';
    if (!form.parentName.trim()) next.parentName = 'Parent or guardian name is required';
    if (!form.email.trim()) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address';
    }
    if (!form.phone.trim()) {
      next.phone = 'Phone number is required';
    } else if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid phone number';
    }
    if (!form.message.trim()) next.message = 'Please tell us a bit about your child';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setForm({ studentName: '', grade: '', parentName: '', email: '', phone: '', message: '' });
      setErrors({});
      toast.success('Inquiry submitted!', {
        description: 'Our admissions team will contact you within two business days.',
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
    <Reveal className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-xl shadow-navy-900/5 md:p-8">
        <h2 className="font-heading text-2xl font-bold text-navy-800">Inquiry Form</h2>
        <p className="mt-2 text-sm text-navy-600">
          Fields marked with <span className="text-gold-600">*</span> are required.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div>
            <Label htmlFor="studentName" className="text-navy-700">
              Student Name <span className="text-gold-600">*</span>
            </Label>
            <Input
              id="studentName"
              value={form.studentName}
              onChange={(e) => update('studentName', e.target.value)}
              placeholder="Jane Doe"
              aria-invalid={!!errors.studentName}
              className={errors.studentName ? 'border-destructive focus-visible:ring-destructive' : ''}
            />
            {errors.studentName && <p className="mt-1 text-xs text-destructive">{errors.studentName}</p>}
          </div>

          <div>
            <Label htmlFor="grade" className="text-navy-700">
              Grade Applying For <span className="text-gold-600">*</span>
            </Label>
            <Select value={form.grade} onValueChange={(v) => update('grade', v)}>
              <SelectTrigger
                id="grade"
                className={errors.grade ? 'border-destructive focus:ring-destructive' : ''}
                aria-invalid={!!errors.grade}
              >
                <SelectValue placeholder="Select a grade" />
              </SelectTrigger>
              <SelectContent>
                {gradeOptions.map((g) => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.grade && <p className="mt-1 text-xs text-destructive">{errors.grade}</p>}
          </div>

          <div>
            <Label htmlFor="parentName" className="text-navy-700">
              Parent / Guardian Name <span className="text-gold-600">*</span>
            </Label>
            <Input
              id="parentName"
              value={form.parentName}
              onChange={(e) => update('parentName', e.target.value)}
              placeholder="John Doe"
              aria-invalid={!!errors.parentName}
              className={errors.parentName ? 'border-destructive focus-visible:ring-destructive' : ''}
            />
            {errors.parentName && <p className="mt-1 text-xs text-destructive">{errors.parentName}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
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

            <div>
              <Label htmlFor="phone" className="text-navy-700">
                Phone <span className="text-gold-600">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="(217) 555-0142"
                aria-invalid={!!errors.phone}
                className={errors.phone ? 'border-destructive focus-visible:ring-destructive' : ''}
              />
              {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="message" className="text-navy-700">
              Tell us about your child <span className="text-gold-600">*</span>
            </Label>
            <Textarea
              id="message"
              value={form.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder="Share your child's interests, strengths, and what you're looking for in a school..."
              rows={5}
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
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Inquiry
              </>
            )}
          </Button>
        </form>
      </div>
    </Reveal>
  );
}
