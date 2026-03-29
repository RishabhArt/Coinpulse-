'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Approximate USD exchange rates for common currencies
// 1 USD = X units of currency
const USD_RATES: Record<string, number> = {
  usd: 1, eur: 0.92, gbp: 0.79, jpy: 149.5, cad: 1.36,
  aud: 1.53, chf: 0.89, cny: 7.24, inr: 83.2, krw: 1325,
  brl: 4.97, mxn: 17.2, sgd: 1.34, hkd: 7.82, sek: 10.4,
  nok: 10.6, dkk: 6.88, pln: 4.02, czk: 22.5, huf: 355,
  try: 30.8, rub: 89.5, zar: 18.6, aed: 3.67, sar: 3.75,
  thb: 35.2, myr: 4.72, php: 56.4, idr: 15600, vnd: 24500,
  btc: 0.0000145, eth: 0.000435, bnb: 0.00315,
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  usd: '$', eur: '€', gbp: '£', jpy: '¥', cad: 'CA$',
  aud: 'A$', chf: 'Fr', cny: '¥', inr: '₹', krw: '₩',
  btc: '₿', eth: 'Ξ', bnb: 'BNB',
};

const Converter = ({ symbol, icon, priceList }: ConverterProps) => {
  const [currency, setCurrency] = useState('usd');
  const [amount, setAmount] = useState('10');

  // Get coin's USD price (from priceList or fallback)
  const usdPrice = priceList?.usd ?? priceList?.[Object.keys(priceList)[0]] ?? 0;

  // Convert: amount of coin → target currency
  const targetRate = USD_RATES[currency] ?? 1;
  const convertedPrice = (parseFloat(amount) || 0) * usdPrice * targetRate;

  const currencySymbol = CURRENCY_SYMBOLS[currency] ?? currency.toUpperCase();

  // Build display price list from USD rates
  const availableCurrencies = Object.keys(USD_RATES);

  return (
    <div id="converter">
      <h4>{symbol.toUpperCase()} Converter</h4>

      <div className="panel">
        <div className="input-wrapper">
          <Input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input"
          />
          <div className="coin-info">
            <Image src={icon} alt={symbol} width={20} height={20} />
            <p>{symbol.toUpperCase()}</p>
          </div>
        </div>

        <div className="divider">
          <div className="line" />
          <Image src="/converter.svg" alt="converter" width={32} height={32} className="icon" />
        </div>

        <div className="output-wrapper">
          <p>
            {currencySymbol}{convertedPrice >= 0.01
              ? convertedPrice.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: currency === 'btc' || currency === 'eth' ? 8 : 2,
                })
              : convertedPrice.toLocaleString(undefined, { maximumSignificantDigits: 4 })}
          </p>

          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger className="select-trigger" value={currency}>
              <SelectValue placeholder="Select" className="select-value">
                {currency.toUpperCase()}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="select-content" data-converter>
              {availableCurrencies.map((code) => (
                <SelectItem value={code} key={code} className="select-item">
                  {code.toUpperCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default Converter;
