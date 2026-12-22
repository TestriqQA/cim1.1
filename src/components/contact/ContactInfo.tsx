import { Mail, MapPin, Phone, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function ContactInfo() {
    const contactDetails = [
        {
            icon: Mail,
            title: 'Email Us',
            content: 'contact@cinuteinfomedia.com',
            link: 'mailto:contact@cinuteinfomedia.com',
            color: 'bg-[#4b277a] '
        },
        {
            icon: Phone,
            title: 'Call Us',
            content: '+91 9004988859',
            link: 'tel:+919004988859',
            color: 'bg-[#4b277a] '
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            content: 'Office #3, 2nd Floor, Ashley Tower, Kanakia Road, Vagad Nagar, Beverly Park, Mira Road, Mira Bhayandar, Mumbai, Maharashtra 401105',
            link: 'https://maps.google.com/?q=Office+3+2nd+Floor+Ashley+Tower+Kanakia+Road+Mira+Road+Mumbai+Maharashtra+401105',
            color: 'bg-[#4b277a] '
        },
        {
            icon: Clock,
            title: 'Working Hours',
            content: 'Mon - Sat: 9:00 AM - 8:00 PM',
            link: '/contact',
            color: 'bg-[#97288e] '
        }
    ];

    return (
        <section className="py-12 bg-white" style={{ backgroundColor: "var(--background)" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {contactDetails.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent text-center"
                                style={{
                                    animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                                }}
                            >
                                <div className={`w-16 h-16 rounded-2xl ${item.color} p-4 mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                                    <Icon className="w-full h-full text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {item.title}
                                </h3>
                                <a href={item.link} className="text-gray-600 hover:text-(--rd-brand-text) transition-colors leading-relaxed block">
                                    {item.content}
                                </a>
                            </div>
                        );
                    })}
                </div>

                {/* Social Links */}
                <div className="mt-16 text-center">
                    <p className="text-lg text-gray-600 mb-6">Follow us on social media</p>
                    <div className="flex justify-center space-x-6">
                        {[
                            { icon: Facebook, color: 'hover:text-(--rd-brand-text)' },
                            { icon: Twitter, color: 'hover:text-(--rd-brand-text)' },
                            { icon: Instagram, color: 'hover:text-(--rd-accent)' },
                            { icon: Linkedin, color: 'hover:text-(--rd-brand-text)' }
                        ].map((social, index) => {
                            const Icon = social.icon;
                            return (
                                <Link
                                    key={index}
                                    href="/contact"
                                    className={`w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 ${social.color} transition-all hover:scale-110 hover:shadow-md`}
                                    aria-label={`Visit our social profile`}
                                >
                                    <Icon className="w-6 h-6" />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
