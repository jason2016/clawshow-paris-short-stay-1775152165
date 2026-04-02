export const SITE_DATA = {
  "siteName": "Paris Short Stay",
  "contactEmail": "puflorent@gmail.com",
  "contactPhone": "+33 6 42 98 45 35",
  "currency": "€",
  "language": "en",
  "paymentUrl": "https://checkout.stripe.com/c/pay/cs_test_a1McWQGrXkRs3LG3kRGNhIHD1Kc74rOqr5WWOqplUuV79mBR6eBXLWNMVy#fidnandhYHdWcXxpYCc%2FJ2FgY2RwaXEnKSdkdWxOYHwnPyd1blpxYHZxWjA0VkZ8Ml9HTT1hSX1%2FMnJicHRdREdfQHZDX3xGNkBjfUxGf0t2VkZjYEJKbXREQlFpaE9NYnBQMGpdbWJ3NUl2UkBkPUNTSERudl99dmlHNEsxR0xmUzNUNTU9U2dqTjU3MicpJ2N3amhWYHdzYHcnP3F3cGApJ2dkZm5id2pwa2FGamlqdyc%2FJyZjY2NjY2MnKSdpZHxqcHFRfHVgJz8ndmxrYmlgWmxxYGgnKSdga2RnaWBVaWRmYG1qaWFgd3YnP3F3cGB4JSUl",
  "properties": [
    {
      "name": "Paris 2-Bedroom Apartment",
      "location": "Paris, France",
      "description": "Charming 2-bedroom apartment in the heart of Paris. Bright, fully furnished and equipped, ideal for families or couples looking for a comfortable stay in one of the world's most beautiful cities.",
      "bedrooms": 2,
      "bathrooms": 1,
      "maxGuests": 4,
      "pricePerNight": 28,
      "amenities": [
        "WiFi",
        "Fully Equipped Kitchen",
        "Washing Machine",
        "Heating",
        "City View"
      ]
    }
  ]
};

export type SiteData = typeof SITE_DATA;
