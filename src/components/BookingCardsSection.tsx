import Eyebrow from "./Eyebrow";
import SunIcon from "../assets/images/icon-sun.svg";
import BarcodeIcon from "../assets/images/icon-barcode.svg";

const BookingCardsSection = () => {
  return (
    <div>
      <WelcomeCard />
      <ReceiptCard />
    </div>
  );
};

function WelcomeCard() {
  return (
    <article className="rounded-[20px] p-6 space-y-5 bg-radial-[at_75%_25%] from-terracotta-400 via-terracotta-500 to-terracotta-700 rotate-2 drop-shadow-2xl">
      <div className="border-t border-dotted border-terracotta-400 pt-4 flex justify-between">
        <Eyebrow variant="white">Welcome card</Eyebrow>
        <img src={SunIcon} alt="Sun icon" className="size-12.25" />
      </div>

      <div className="space-y-6">
        <div className="">
          <p className="text-preset-4 italic text-sun-200">
            A note from your host,
          </p>
          <h2 className="text-preset-1 italic mt-2 text-sun-50">Margaux.</h2>
        </div>
        <p className="text-preset-5 font-medium text-sun-50">
          We're so glad you're coming. The shutters will be open, the lemonade
          cold, and the cat - Poivre - pretending not to notice you.
        </p>
      </div>

      <div className="mt-15">
        <Eyebrow variant="white">Room</Eyebrow>
        <h3 className="text-preset-4 mt-2 text-sun-50">La Garrigue</h3>
      </div>
    </article>
  );
}

function ReceiptCard() {
  return (
    <article className="mt-4 rounded-[20px] p-6 bg-neutral-50 space-y-5 border border-neutral-400 -rotate-2 drop-shadow-2xl">
      <div className="flex justify-between items-start border-b border-dashed border-neutral-400 pb-3">
        <div className="space-y-1">
          <Eyebrow variant="black">Receipt</Eyebrow>
          <h3 className="text-preset-4">Your stay</h3>
        </div>

        <div className="flex flex-col gap-0.5">
          <Eyebrow variant="black">
            № MS-2026 <br />
            0421-AH
          </Eyebrow>
        </div>
      </div>
      <div className="flex justify-center gap-20">
        <div className="text-center">
          <Eyebrow variant="black">Check in</Eyebrow>
          <h2 className="text-preset-2 mt-2 text-neutral-900">25 Apr</h2>
          <p className="text-preset-7 mt-1.5 text-neutral-700">
            Saturday · 15:00
          </p>
        </div>
        <div className="text-center">
          <Eyebrow variant="black">Check out</Eyebrow>
          <h2 className="text-preset-2 mt-2 text-neutral-900">29 Apr</h2>
          <p className="text-preset-7 mt-1.5 text-neutral-700">
            Wednesday · 11:00
          </p>
        </div>
      </div>
      <div className="space-y-2 pt-3 border-t border-dashed border-neutral-400">
        <div className="flex justify-between items-center">
          <p className="text-preset-5 text-neutral-900">
            Room · La Garrigue x 4 nights
          </p>
          <p className="text-preset-9 text-neutral-900">€ 620.00</p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-preset-5 text-neutral-900">Breakfast x 2 guests</p>
          <p className="text-preset-9 text-neutral-900">€ 96.00</p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-preset-5 text-neutral-900">Tourist tax</p>
          <p className="text-preset-9 text-neutral-900">€ 14.40</p>
        </div>
      </div>
      <div className="flex justify-between items-center border-t border-solid border-neutral-600 pt-5">
        <p className="text-preset-8 uppercase text-neutral-600">Total paid</p>
        <h3 className="text-preset-3 text-neutral-900">€ 730.40</h3>
      </div>
      <div className="flex justify-between items-center">
        <Eyebrow variant="black">Paid · Wise · GBP</Eyebrow>
        <img
          src={BarcodeIcon}
          alt="Barcode icon"
          className=""
          width={93}
          height={28}
        />
      </div>
    </article>
  );
}

export default BookingCardsSection;
