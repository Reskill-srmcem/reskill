import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageHead } from "@/components/page";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/field";
import { site } from "@/data/site";
import { usePageMeta } from "@/lib/meta";
const cats = ["General inquiry", "Workshop or speaking proposal", "Partnership", "Sponsorship", "Volunteering"] as const;
const schema = z.object({ name: z.string().trim().min(1, "Enter your name."), email: z.string().email("Enter a valid email address."), category: z.enum(cats), message: z.string().trim().min(10, "Write a message of at least 10 characters.") });
type Values = z.infer<typeof schema>;
export default function ContactPage() {
  usePageMeta("Contact", "Get in touch with the Reskill Campus community.");
  const [status, setStatus] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { category: cats[0] } });
  const onSubmit = (v: Values) => {
    if (!site.contactEmail) return setStatus("Nothing was sent. A contact email has not been configured yet.");
    location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(v.category)}&body=${encodeURIComponent(`${v.message}\n\n${v.name} (${v.email})`)}`;
  };
  return (
    <>
      <PageHead label="Say hello" a="Get in" b="touch." text="Questions, speaking proposals, partnerships or a wish to help out. Tell us what's on your mind." />
      <div className="grid gap-[var(--gutter)] px-[var(--gutter)] pb-24 md:grid-cols-2">
        <form noValidate onSubmit={handleSubmit(onSubmit)} aria-describedby="proto">
          <p id="proto" className="label">Frontend prototype: this form does not send messages yet.</p>
          <Label htmlFor="name">Name</Label><Input id="name" aria-invalid={!!errors.name} aria-describedby="e-name" {...register("name")} /><FieldError id="e-name" msg={errors.name?.message} />
          <Label htmlFor="email">Email</Label><Input id="email" type="email" aria-invalid={!!errors.email} aria-describedby="e-email" {...register("email")} /><FieldError id="e-email" msg={errors.email?.message} />
          <Label htmlFor="category">Inquiry category</Label><Select id="category" {...register("category")}>{cats.map((c) => <option key={c}>{c}</option>)}</Select>
          <Label htmlFor="message">Message</Label><Textarea id="message" rows={5} aria-invalid={!!errors.message} aria-describedby="e-message" {...register("message")} /><FieldError id="e-message" msg={errors.message?.message} />
          <p className="text-sm text-sec">We use what you enter only to reply to you.</p>
          <Button type="submit" className="mt-3.5">{site.contactEmail ? "Open in your email app" : "Check message"}</Button>
          <p role="status" className="mt-2 text-sm">{status}</p>
        </form>
        <div>
          <h2 className="font-serif text-5xl">Elsewhere</h2>
          <p className="lead">{site.contactEmail ? <a className="ulink" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : "A public contact email has not been published yet."}</p>
          <p className="mt-3.5">{site.social.length ? site.social.map((s) => <a key={s.url} className="ulink mr-4" href={s.url}>{s.label}</a>) : "Social links will appear here once confirmed."}</p>
          <p className="mt-6">Speakers and partners: include your topic or proposal, expected audience and timing.</p>
        </div>
      </div>
    </>
  );
}
