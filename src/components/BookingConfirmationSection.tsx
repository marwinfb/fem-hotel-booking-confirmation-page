import Button from "./Button";

const BookingConfirmationSection = () => {
  return (
    <section>
      <div className="flex flex-col justify-between md:flex-row md:items-center ">
        <div className="space-y-1">
          <span className="font-mono font-normal text-[12px] leading-[1.4] tracking-[2px] uppercase text-neutral-600">Booking · Confirmed</span>
          <h1 className="font-serif font-normal text-[40px] leading-[1.2] tracking-[.5px] text-neutral-900">Bienvenue, <span className="italic text-terracotta-600">Lucia.</span></h1>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 max-w-sm md:max-w-lg md:mt-0">
          <Button variant="outline">Print receipt</Button>
          <Button variant="solid">Add to calendar</Button>
        </div>    
      </div>
    </section>
  );
};

export default BookingConfirmationSection;
