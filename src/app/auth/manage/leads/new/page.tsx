import NewLeadForm from '@/components/forms/newLeadForm';

export default function CreateNewLeadPage() {
  return (
    <div className="flex w-full flex-col gap-8 md:gap-12 lg:gap-16">
      <h1 className="font-heading text-3xl font-black tracking-tight text-balance sm:text-4xl">
        Create New Lead
      </h1>

      <NewLeadForm />
    </div>
  );
}
