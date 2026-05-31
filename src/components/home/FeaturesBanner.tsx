import { Truck, ShieldCheck, CircleDollarSign, Headphones } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'On orders over $50',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    desc: '100% secure payment',
  },
  {
    icon: CircleDollarSign,
    title: 'Money Back',
    desc: '30 days return policy',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Dedicated support',
  },
];

const FeaturesBanner = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/10">
        {features.map((item, idx) => (
          <div key={idx} className="flex flex-col lg:flex-row items-center lg:items-start gap-4 text-center lg:text-left">
            <item.icon className="text-primary w-8 h-8 lg:w-10 lg:h-10 shrink-0" />
            <div>
              <h4 className="font-semibold text-white mb-1">{item.title}</h4>
              <p className="text-xs text-muted">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesBanner;
