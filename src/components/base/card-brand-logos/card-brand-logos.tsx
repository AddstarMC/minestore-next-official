import Image from 'next/image';
import { joinClasses } from '@helpers/join-classes';

// Payment types available through our Stripe checkout
const BRANDS = [
    { name: 'Visa', file: 'visa.svg' },
    { name: 'Mastercard', file: 'mastercard.svg' },
    { name: 'American Express', file: 'amex.svg' },
    { name: 'Google Pay', file: 'googlepay.svg' }
];

type CardBrandLogosProps = {
    className?: string;
    logoClassName?: string;
};

export const CardBrandLogos = ({ className, logoClassName }: CardBrandLogosProps) => (
    <div className={joinClasses('flex items-center', className)}>
        {BRANDS.map(({ name, file }) => (
            <Image
                key={name}
                className={joinClasses('w-auto', logoClassName)}
                src={`/media/payments/cards/${file}`}
                alt={name}
                width={38}
                height={24}
            />
        ))}
    </div>
);
