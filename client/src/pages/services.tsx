import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Truck, 
  Globe, 
  CreditCard, 
  Warehouse, 
  ArrowRightLeft, 
  DollarSign, 
  CheckCircle,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Truck,
      title: "Express Delivery",
      description: "Fast and reliable delivery across the Philippines. Same-day and next-day delivery options available.",
      features: [
        "Same-day delivery in Metro Manila",
        "1-2 days nationwide delivery",
        "Real-time tracking"
      ]
    },
    {
      icon: Globe,
      title: "International Shipping",
      description: "Send packages worldwide with our trusted international shipping network.",
      features: [
        "200+ destination countries",
        "Customs documentation support",
        "Insurance coverage available"
      ]
    },
    {
      icon: CreditCard,
      title: "Cash on Delivery",
      description: "Collect payments for your customers with our secure COD service.",
      features: [
        "Secure payment collection",
        "Fast remittance processing",
        "E-commerce integration"
      ]
    },
    {
      icon: Warehouse,
      title: "Warehousing",
      description: "Secure storage solutions with inventory management and fulfillment services.",
      features: [
        "Climate-controlled facilities",
        "Inventory management system",
        "Order fulfillment"
      ]
    },
    {
      icon: ArrowRightLeft,
      title: "Cargo Services",
      description: "Heavy and bulk shipments handled with specialized cargo transportation.",
      features: [
        "Air and sea cargo",
        "Door-to-door delivery",
        "Special handling available"
      ]
    },
    {
      icon: DollarSign,
      title: "Money Transfer",
      description: "Secure and fast remittance services for domestic and international transfers.",
      features: [
        "Instant money transfer",
        "Competitive exchange rates",
        "Wide pickup network"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Services Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="services-title">
          Our Services
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Comprehensive shipping and logistics solutions for your business and personal needs
        </p>
      </div>

      {/* Main Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {services.map((service, index) => (
          <Card 
            key={service.title} 
            className="hover:shadow-md transition-shadow duration-200"
            data-testid={`service-card-${index}`}
          >
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="ml-3">{service.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact Information */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4" data-testid="contact-title">
              Need Help with Your Shipment?
            </h3>
            <p className="text-primary-foreground/90 mb-6">
              Our customer service team is here to assist you with all your shipping needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div data-testid="contact-phone">
                <div className="flex items-center justify-center mb-2">
                  <Phone className="w-5 h-5 mr-2" />
                  <h4 className="font-semibold">Call Us</h4>
                </div>
                <p className="text-primary-foreground/90">+63 961-631-2656</p>
                <p className="text-primary-foreground/90">+63 931-789-7660</p>
              </div>
              <div data-testid="contact-email">
                <div className="flex items-center justify-center mb-2">
                  <Mail className="w-5 h-5 mr-2" />
                  <h4 className="font-semibold">Email Us</h4>
                </div>
                <p className="text-primary-foreground/90">customercare@lbcexpress.com</p>
              </div>
              <div data-testid="contact-address">
                <div className="flex items-center justify-center mb-2">
                  <MapPin className="w-5 h-5 mr-2" />
                  <h4 className="font-semibold">Visit Us</h4>
                </div>
                <p className="text-primary-foreground/90">LBC Building, 1240 J.P. Rizal Avenue</p>
                <p className="text-primary-foreground/90">Makati City, Philippines</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
