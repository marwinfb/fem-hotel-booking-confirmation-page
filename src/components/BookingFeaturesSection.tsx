import KeyIcon from "../assets/images/icon-key.svg";
import WiFiIcon from "../assets/images/icon-wifi.svg";
import BreakfastIcon from "../assets/images/icon-breakfast.svg";

type wifiCredentials = {
  network: string;
  password: string;
};

type FeatureDetail = {
  id: number;
  eyebrow: string;
  icon: string;
  iconBackgroundClass: string;
  accentTextClass: string;
  wifiCredentials?: wifiCredentials;
  title: string;
  subtitle: string;
  description?: string;
};

const featuresDetails: FeatureDetail[] = [
  {
    id: 1,
    eyebrow: "Arrival",
    icon: KeyIcon,
    iconBackgroundClass: "bg-terracotta-600",
    accentTextClass: "text-terracotta-600",
    title: "Check-in from 15:00",
    subtitle: "Sat, 25 April",
    description: "Ring the brass bell by the blue door. If we're at the market, the key is in the terracotta pot by the olive tree.",
  },
  {
    id: 2,
    eyebrow: "Wifi",
    icon: WiFiIcon,
    iconBackgroundClass: "bg-blue-500",
    accentTextClass: "text-blue-500",
    title: "Le Soleil · Guest",
    subtitle: "Password below",
    wifiCredentials: {
      network: "Le Soleil · Guest",
      password: "soleil-2026",
    },
  },
  {
    id: 3,
    eyebrow: "Breakfast",
    icon: BreakfastIcon,
    iconBackgroundClass: "bg-rose-400",
    accentTextClass: "text-rose-500",
    title: "Served 8 - 10:30",
    subtitle: "On the terrace",
    description: "Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before.",
  },
];

const BookingFeaturesSection = () => {
  return (
    <section className="grid grid-cols-1 gap-6">

        {featuresDetails.map((feature) => (
            <article key={feature.id} className="rounded-2xl py-5 px-4 shadow-xl bg-neutral-50 border border-neutral-400">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className={`size-10 rounded-lg flex items-center justify-center ${feature.iconBackgroundClass}`}>
                            <img src={feature.icon} alt={feature.eyebrow} className="size-6" />
                        </div> 
                        <h6 className={`text-preset-6 uppercase ${feature.accentTextClass}`}>{feature.eyebrow}</h6>
                    </div>
                    <div className={`flex items-center gap-2.5 ${feature.accentTextClass}`}>
                        <h3 className="text-preset-3">0{feature.id}</h3>
                    </div>
                  </div>

                  <div className="mt-4">
                      <div className="mb-2">
                          <h3 className="text-preset-3 text-neutral-900">{feature.title}</h3>
                          <p className="mt-2 text-preset-7 text-neutral-600">{feature.subtitle}</p>
                          {
                            feature.description ? (
                              <p className="mt-4 text-preset-5 text-neutral-700">{feature.description}</p>
                            ) : ( 
                            <div className="mt-4 flex flex-col items-stretch gap-2.5">
                              {feature.wifiCredentials && (
                                Object.entries(feature.wifiCredentials).map(([credentialKey, credentialValue]) => (
                                  <div key={credentialKey} className="flex items-center justify-between gap-2.5 bg-neutral-200 px-2.5 py-[7.5px] rounded-lg">
                                    <span className="uppercase text-preset-8 text-neutral-600">{credentialKey}</span>
                                    <p className="text-preset-7 text-neutral-900">{credentialValue}</p>
                                  </div>
                                ))
                              )}
                            </div>
                            )
                          }
                      </div>
                  </div>
                </div>
            </article>
        ))}

    </section>
  );
};

export default BookingFeaturesSection;
