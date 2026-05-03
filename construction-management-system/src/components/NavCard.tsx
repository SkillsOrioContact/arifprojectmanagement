import Link from "next/link";

interface NavCardProps {
  href: string;
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
  title: string;
  description: string;
}

export function NavCard({ 
  href, 
  icon, 
  iconBgColor, 
  iconColor, 
  title, 
  description 
}: NavCardProps) {
  return (
    <Link href={href} className="block">
      <div className="card hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="flex items-center mb-4">
          <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center mr-4`}>
            {icon}
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}

interface FeatureItemProps {
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
  title: string;
  description: string;
}

export function FeatureItem({ 
  icon, 
  iconBgColor, 
  iconColor, 
  title, 
  description 
}: FeatureItemProps) {
  return (
    <div className="text-center p-4">
      <div className={`w-10 h-10 ${iconBgColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 mt-1">{description}</p>
    </div>
  );
}
