/**
 * Site-wide JSON-LD, written out from noble/00-root.md section 5 ("Site-wide
 * JSON-LD"). Rendered once in app/layout.tsx so it is on every page. Page files
 * add their own graph and point back to #organization and #website by @id.
 */
export const rootSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MovingCompany",
      "@id": "https://noblemoversandpackersdubai.ae/#organization",
      "name": "Noble Movers and Packers",
      "alternateName": [
        "Noble Movers",
        "نوبل نقل اثاث"
      ],
      "url": "https://noblemoversandpackersdubai.ae/",
      "description": "Noble Movers and Packers is a Dubai Municipality licensed and insured moving company operating since 2018. The company provides local, house, apartment, villa, office and furniture moving, packing and unpacking, handyman and appliance disconnection services across Dubai and all seven UAE emirates, with 24/7 customer support and fixed, all-inclusive quotations.",
      "slogan": "Pack. Load. Move. Setup.",
      "foundingDate": "2018",
      "logo": {
        "@id": "https://noblemoversandpackersdubai.ae/#logo"
      },
      "image": [
        {
          "@id": "https://noblemoversandpackersdubai.ae/#logo"
        },
        "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-in-dubai-truck.webp"
      ],
      "telephone": "+971524848007",
      "email": "noblemoversandpackers@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dubai",
        "addressRegion": "Dubai",
        "addressCountry": "AE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.2048,
        "longitude": 55.2708
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "priceRange": "From AED 550",
      "currenciesAccepted": "AED",
      "paymentAccepted": "Cash, Credit Card, Debit Card, Bank Transfer",
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Dubai",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Abu Dhabi",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Sharjah",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Ajman",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Ras Al Khaimah",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Fujairah",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Umm Al Quwain",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Arab Emirates"
          }
        },
        {
          "@type": "City",
          "name": "Al Ain",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Abu Dhabi",
            "containedInPlace": {
              "@type": "Country",
              "name": "United Arab Emirates"
            }
          }
        }
      ],
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Trade licence",
        "recognizedBy": {
          "@type": "GovernmentOrganization",
          "name": "Dubai Municipality"
        }
      },
      "contactPoint": {
        "@id": "https://noblemoversandpackersdubai.ae/#customer-service"
      },
      "hasOfferCatalog": {
        "@id": "https://noblemoversandpackersdubai.ae/#offer-catalog"
      },
      "sameAs": [
        "https://www.facebook.com/noblemoversandpackers",
        "https://www.instagram.com/noblemoversandpackers/",
        "https://x.com/noble_movers"
      ]
    },
    {
      "@type": "ImageObject",
      "@id": "https://noblemoversandpackersdubai.ae/#logo",
      "url": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-logo-square.png",
      "contentUrl": "https://noblemoversandpackersdubai.ae/images/noble-movers-and-packers-logo-square.png",
      "caption": "Noble Movers and Packers logo",
      "width": 512,
      "height": 512
    },
    {
      "@type": "ContactPoint",
      "@id": "https://noblemoversandpackersdubai.ae/#customer-service",
      "contactType": "customer service",
      "telephone": "+971524848007",
      "email": "noblemoversandpackers@gmail.com",
      "areaServed": "AE",
      "availableLanguage": [
        "English"
      ],
      "hoursAvailable": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://noblemoversandpackersdubai.ae/#offer-catalog",
      "name": "Moving and Packing Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/local-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/local-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/local-movers-in-dubai#service",
            "name": "Local Movers in Dubai",
            "serviceType": "Local Moving",
            "url": "https://noblemoversandpackersdubai.ae/local-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/house-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/house-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/house-movers-in-dubai#service",
            "name": "House Movers in Dubai",
            "serviceType": "House Moving",
            "url": "https://noblemoversandpackersdubai.ae/house-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/villa-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/villa-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/villa-movers-in-dubai#service",
            "name": "Villa Movers in Dubai",
            "serviceType": "Villa Moving",
            "url": "https://noblemoversandpackersdubai.ae/villa-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/apartment-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/apartment-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/apartment-movers-in-dubai#service",
            "name": "Apartment Movers in Dubai",
            "serviceType": "Apartment Moving",
            "url": "https://noblemoversandpackersdubai.ae/apartment-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/furniture-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/furniture-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/furniture-movers-in-dubai#service",
            "name": "Furniture Movers in Dubai",
            "serviceType": "Furniture Moving",
            "url": "https://noblemoversandpackersdubai.ae/furniture-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/office-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/office-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/office-movers-in-dubai#service",
            "name": "Office Movers in Dubai",
            "serviceType": "Office Moving",
            "url": "https://noblemoversandpackersdubai.ae/office-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        },
        {
          "@type": "Offer",
          "@id": "https://noblemoversandpackersdubai.ae/affordable-movers-in-dubai#offer",
          "url": "https://noblemoversandpackersdubai.ae/affordable-movers-in-dubai",
          "offeredBy": {
            "@id": "https://noblemoversandpackersdubai.ae/#organization"
          },
          "itemOffered": {
            "@type": "Service",
            "@id": "https://noblemoversandpackersdubai.ae/affordable-movers-in-dubai#service",
            "name": "Affordable Movers in Dubai",
            "serviceType": "Moving and Packing",
            "url": "https://noblemoversandpackersdubai.ae/affordable-movers-in-dubai",
            "provider": {
              "@id": "https://noblemoversandpackersdubai.ae/#organization"
            },
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Dubai",
              "containedInPlace": {
                "@type": "Country",
                "name": "United Arab Emirates"
              }
            }
          }
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://noblemoversandpackersdubai.ae/#website",
      "url": "https://noblemoversandpackersdubai.ae/",
      "name": "Noble Movers and Packers",
      "alternateName": "Noble Movers",
      "publisher": {
        "@id": "https://noblemoversandpackersdubai.ae/#organization"
      },
      "inLanguage": "en-AE"
    }
  ]
} as const;
