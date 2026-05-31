import { Truck, ShieldCheck, RefreshCw, Headphones } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'On orders over $50',
    color: '#8b5cf6'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    desc: '100% secure payment',
    color: '#a855f7'
  },
  {
    icon: RefreshCw,
    title: 'Money Back',
    desc: '30 days return policy',
    color: '#d946ef'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Dedicated support',
    color: '#3b82f6'
  },
];

const FeaturesBanner = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-2xl bg-[#090d1a]/50 border border-white/5">
        {features.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 p-2">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}25` }}>
              <item.icon className="w-5 h-5" style={{ color: item.color }} />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-sm leading-none mb-1">{item.title}</h4>
              <p className="text-[10px] text-gray-500 font-semibold">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesBanner;
