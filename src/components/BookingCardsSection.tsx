import Eyebrow from "./Eyebrow";
import SunIcon from "../assets/images/icon-sun.svg";
import BarcodeIcon from "../assets/images/icon-barcode.svg";

const BookingCardsSection = () => {
  return (
    <div className="flex flex-col gap-6 items-center md:items-stretch md:justify-center md:flex-row md:gap-8">
      <WelcomeCard />
      <ReceiptCard />
    </div>
  );
};

function WelcomeCard() {
  return (
    <article className="md:order-1 flex-1 w-full max-w-96 rounded-[20px] p-6 space-y-5 bg-radial-[at_75%_25%] from-terracotta-400 via-terracotta-500 to-terracotta-700 drop-shadow-2xl">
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
  const checkInOutDetails = [
    {
      title: "Check in",
      date: "25 Apr",
      day: "Saturday",
      time: "15:00",
    },
    {
      title: "Check out",
      date: "29 Apr",
      day: "Wednesday",
      time: "11:00",
    },
  ];

  const billingDetails = [
    {
      description: "Room · La Garrigue x 4 nights",
      amount: "€ 620.00",
    },
    {
      description: "Breakfast x 2 guests",
      amount: "€ 96.00",
    },
    {
      description: "Tourist tax",
      amount: "€ 14.40",
    },
  ];
  
  return (
    <article className="flex-1 w-full max-w-96 not-target:rounded-[20px] p-6 bg-neutral-50 space-y-5 border border-neutral-400 drop-shadow-2xl">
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
        {checkInOutDetails.map((detail) => (
            <div className="text-center" key={detail.title}>
              <Eyebrow variant="black">{detail.title}</Eyebrow>
              <h2 className="text-preset-2 mt-2 text-neutral-900">{detail.date}</h2>
              <p className="text-preset-7 mt-1.5 text-neutral-700">
                {detail.day} · {detail.time}
              </p>
            </div>
          ))}
      </div>

      <div className="space-y-2 pt-3 border-t border-dashed border-neutral-400">
          {billingDetails.map((item, index) => (
            <div className="flex justify-between items-center" key={index}>
              <p className="text-preset-5 text-neutral-900">{item.description}</p>
              <p className="text-preset-9 text-neutral-900">{item.amount}</p>
            </div>
          ))}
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
