import React from "react";
import "./style.css";

/* Components of Our Food-Order App
 * Header
 * - Logo
 * - Nav Items
 * Body
 * - Search Bar
 * - Restaurant-Container
 *  - Restaurant-Card
 *    - Img
 *    - Name of Res, Star Rating, cuisine, delivery time.
 * Footer
 * - Copyright
 * - Links
 * - Address
 * - Contact
 */

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          width="50"
          height="50"
          src="https://cdn-icons-png.flaticon.com/512/2721/2721986.png"
          alt="Logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const styleCard = {
  backgroundColor: "#f0f0f0",
};

const RestaurantCard = (props) => {
  const { resData } = props;

  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo, sla } = resData?.info;

  return (
    <div className="res-card" style={styleCard}>
      <img
        className="res-img"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          cloudinaryImageId
        }
        alt="res-img"
      />
      <h3>{name}</h3>
      <h4>{avgRating} stars</h4>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{costForTwo}</h4>
      <h4>{sla.deliveryTime} mins</h4>
    </div>
  );
};

const resList = [
  {
    info: {
      id: "235289",
      name: "Faasos - Wraps, Rolls & Shawarma",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2024/7/28/f7290805-c5cd-4d65-9583-296fe83086cc_235289.JPG",
      locality: "Razzak Garden Main Rd",
      areaName: "Annanagar",
      costForTwo: "₹200 for two",
      cuisines: [
        "Wraps",
        "rolls",
        "Fast Food",
        "Burger",
        "shawarma",
        "Rice Bowls",
      ],
      avgRating: 4.2,
      parentId: "21809",
      avgRatingString: "4.2",
      totalRatingsString: "5.8K+",
      sla: {
        deliveryTime: 39,
        lastMileTravel: 4.2,
        serviceability: "SERVICEABLE",
        slaString: "35-40 mins",
        lastMileTravelString: "4.2 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-04 03:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "brand_cards/Badges%202026/75_Best%20in%20Rolls2026.png",
            description: "Top-rated for Rolls, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description: "Top-rated for Rolls, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/75_Best%20in%20Rolls2026.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "--",
        },
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/faasos-wraps-rolls-and-shawarma-razzak-garden-main-rd-annanagar-rest235289",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "86724",
      name: "Nasi And Mee",
      cloudinaryImageId: "hxrmcakllab7wu4o6an1",
      locality: "Nungambakkam",
      areaName: "Nungambakkam",
      costForTwo: "₹800 for two",
      cuisines: ["Pan-Asian", "Singaporean", "Malaysian", "Japanese", "Thai"],
      avgRating: 4.6,
      parentId: "19997",
      avgRatingString: "4.6",
      totalRatingsString: "9.6K+",
      sla: {
        deliveryTime: 40,
        lastMileTravel: 2.6,
        serviceability: "SERVICEABLE",
        slaString: "35-45 mins",
        lastMileTravelString: "2.6 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-03 23:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "newg.png",
            description:
              "Premium gourmet restaurant offering an elevated, high-quality food experience.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description:
                    "Premium gourmet restaurant offering an elevated, high-quality food experience.",
                  imageId: "newg.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.4",
          ratingCount: "4.6K+",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/nasi-and-mee-nungambakkam-rest86724",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "23742",
      name: "McDonald's",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/18/2ac87187-a028-4884-b4d2-1b7c765e6e59_23742.JPG",
      locality: "Kilpauk",
      areaName: "Kilpauk",
      costForTwo: "₹400 for two",
      cuisines: ["Burgers", "Beverages", "Cafe", "Desserts"],
      avgRating: 4.3,
      parentId: "630",
      avgRatingString: "4.3",
      totalRatingsString: "47K+",
      sla: {
        deliveryTime: 32,
        lastMileTravel: 2.2,
        serviceability: "SERVICEABLE",
        slaString: "25-30 mins",
        lastMileTravelString: "2.2 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-04 02:45:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
            description: "Top-rated for Bolt, based on user votes.",
          },
          {
            imageId: "brand_cards/Badges%202026/41_Best%20in%20Burger2026.png",
            description: "Top-rated for Burger, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description: "Top-rated for Bolt, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Burger, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/41_Best%20in%20Burger2026.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.2",
          ratingCount: "5.4K+",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/mcdonalds-kilpauk-rest23742",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "17817",
      name: "KFC",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/17/6888bd9d-5611-4074-bbd6-6223fa354a9a_17817.JPG",
      locality: "Nungambakkam",
      areaName: "Nungambakkam",
      costForTwo: "₹400 for two",
      cuisines: ["Burgers", "Fast Food", "Rolls & Wraps"],
      avgRating: 4.2,
      parentId: "547",
      avgRatingString: "4.2",
      totalRatingsString: "32K+",
      sla: {
        deliveryTime: 35,
        lastMileTravel: 3,
        serviceability: "SERVICEABLE",
        slaString: "30-40 mins",
        lastMileTravelString: "3.0 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-04 03:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
            description: "Top-rated for Bolt, based on user votes.",
          },
          {
            imageId: "brand_cards/Badges%202026/41_Best%20in%20Burger2026.png",
            description: "Top-rated for Burger, based on user votes.",
          },
          {
            imageId:
              "brand_cards/Badges%202026/85_Best%20in%20Corporate2026.png",
            description: "Top-rated for Corporate, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description: "Top-rated for Bolt, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Burger, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/41_Best%20in%20Burger2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Corporate, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/85_Best%20in%20Corporate2026.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.0",
          ratingCount: "4.7K+",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/kfc-nungambakkam-rest17817",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "37067",
      name: "Subway",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/ba753e6a-9137-47ec-8525-d6c3ff8f6c48_37067.jpg",
      locality: "Kilpauk",
      areaName: "Kilpauk",
      costForTwo: "₹350 for two",
      cuisines: ["sandwich", "Salads", "wrap", "Healthy Food"],
      avgRating: 4.2,
      parentId: "2",
      avgRatingString: "4.2",
      totalRatingsString: "39K+",
      sla: {
        deliveryTime: 24,
        lastMileTravel: 1.1,
        serviceability: "SERVICEABLE",
        slaString: "20-25 mins",
        lastMileTravelString: "1.1 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-04 05:59:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "Health%20Hub/RX%20BADGE/BADGE2.png",
            description:
              "Meals with high protein, low calorie and no added sugar",
          },
          {
            imageId:
              "brand_cards/Badges%202026/79_Best%20in%20Subs%20&%20Sandwiches2026.png",
            description:
              "Top-rated for Subs & Sandwiches, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description:
                    "Meals with high protein, low calorie and no added sugar",
                  imageId: "Health%20Hub/RX%20BADGE/BADGE2.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description:
                    "Top-rated for Subs & Sandwiches, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/79_Best%20in%20Subs%20&%20Sandwiches2026.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.0",
          ratingCount: "891",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/subway-kilpauk-rest37067",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "726146",
      name: "Theobroma",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/24/8934ca53-188a-45de-9cb6-7233447cd8c9_726146.JPG",
      locality: "Purasaiwakkam",
      areaName: "Purasaiwakkam",
      costForTwo: "₹400 for two",
      cuisines: ["Desserts"],
      avgRating: 4.5,
      parentId: "1040",
      avgRatingString: "4.5",
      totalRatingsString: "5.1K+",
      sla: {
        deliveryTime: 31,
        lastMileTravel: 3,
        serviceability: "SERVICEABLE",
        slaString: "25-30 mins",
        lastMileTravelString: "3.0 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-04 00:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId:
              "brand_cards/Badges%202026/43_Best%20in%20Cakes%20&%20Desserts2026.png",
            description: "Top-rated for Cakes & Desserts, based on user votes.",
          },
          {
            imageId: "brand_cards/Badges%202026/53_Best%20in%20Gourmet2026.png",
            description: "Top-rated for Gourmet, based on user votes.",
          },
          {
            imageId: "newg.png",
            description:
              "Premium gourmet restaurant offering an elevated, high-quality food experience.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description:
                    "Top-rated for Cakes & Desserts, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/43_Best%20in%20Cakes%20&%20Desserts2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Gourmet, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/53_Best%20in%20Gourmet2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description:
                    "Premium gourmet restaurant offering an elevated, high-quality food experience.",
                  imageId: "newg.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.6",
          ratingCount: "732",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/theobroma-purasaiwakkam-rest726146",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "772160",
      name: "Wow! Momo",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/25/0a550aa9-eb7a-4bb5-ad55-e3ae7bc69aa6_772160.JPG",
      locality: "Chennai Corp. Ward - 100",
      areaName: "Kilpauk",
      costForTwo: "₹300 for two",
      cuisines: ["Momos", "Chinese", "fastfood", "Asian", "Beverages"],
      avgRating: 4.3,
      parentId: "1776",
      avgRatingString: "4.3",
      totalRatingsString: "1.6K+",
      sla: {
        deliveryTime: 25,
        lastMileTravel: 1.6,
        serviceability: "SERVICEABLE",
        slaString: "20-25 mins",
        lastMileTravelString: "1.6 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-03 23:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "brand_cards/Badges%202026/46_Best%20in%20Chinese2026.png",
            description: "Top-rated for Chinese, based on user votes.",
          },
          {
            imageId: "brand_cards/Badges%202026/66_Best%20in%20Momo2026.png",
            description: "Top-rated for Momo, based on user votes.",
          },
          {
            imageId: "Rxawards/_CATEGORY-Chinese.png",
            description: "Top-rated for Chinese, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description: "Top-rated for Chinese, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/46_Best%20in%20Chinese2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Momo, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/66_Best%20in%20Momo2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Chinese, based on user votes.",
                  imageId: "Rxawards/_CATEGORY-Chinese.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.3",
          ratingCount: "172",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/wow-momo-corp-ward-100-kilpauk-rest772160",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "518839",
      name: "Starbucks Coffee",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2026/10/10/9ef16a60-97ac-4c4d-ae67-4292702a0116_518839.JPG",
      locality: "Chetpet",
      areaName: "Chetpet",
      costForTwo: "₹400 for two",
      cuisines: [
        "Beverages",
        "Cafe",
        "Snacks",
        "Desserts",
        "Bakery",
        "Ice Cream",
      ],
      avgRating: 4.3,
      parentId: "195515",
      avgRatingString: "4.3",
      totalRatingsString: "1.5K+",
      sla: {
        deliveryTime: 20,
        lastMileTravel: 1.3,
        serviceability: "SERVICEABLE",
        slaString: "15-20 mins",
        lastMileTravelString: "1.3 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-03 23:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId:
              "brand_cards/Badges%202026/110_Best%20in%20Coffee%20&%20Tea2026.png",
            description: "Top-rated for Coffee & Tea, based on user votes.",
          },
          {
            imageId: "Green%20Dot%20Awards/Best%20In%20Veg%20Cafe.png",
            description: "Top-rated vegetarian cafes, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description:
                    "Top-rated for Coffee & Tea, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/110_Best%20in%20Coffee%20&%20Tea2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description:
                    "Top-rated vegetarian cafes, based on user votes.",
                  imageId: "Green%20Dot%20Awards/Best%20In%20Veg%20Cafe.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.3",
          ratingCount: "882",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/starbucks-coffee-chetpet-rest518839",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "37629",
      name: "Shree Mithai",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2026/4/7/39592137-41dc-44ed-b278-104c4541d3ee_37629.jpg",
      locality: "Chetpet",
      areaName: "Nungambakkam",
      costForTwo: "₹250 for two",
      cuisines: ["Desserts", "Street Food", "Chaat"],
      avgRating: 4.6,
      veg: true,
      parentId: "6988",
      avgRatingString: "4.6",
      totalRatingsString: "108K+",
      sla: {
        deliveryTime: 23,
        lastMileTravel: 0.9,
        serviceability: "SERVICEABLE",
        slaString: "20-25 mins",
        lastMileTravelString: "0.9 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-12-03 21:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId:
              "brand_cards/Badges%202026/26_Best%20in%20North%20Indian2026.png",
            description: "Top-rated for North Indian, based on user votes.",
          },
          {
            imageId:
              "brand_cards/Badges%202026/57_Best%20in%20Indian%20Sweets2026.png",
            description: "Top-rated for Indian Sweets, based on user votes.",
          },
          {
            imageId: "brand_cards/Badges%202026/77_Best%20in%20Snacks2026.png",
            description: "Top-rated for Snacks, based on user votes.",
          },
        ],
      },
      isOpen: true,
      aggregatedDiscountInfoV2: {},
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description:
                    "Top-rated for North Indian, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/26_Best%20in%20North%20Indian2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description:
                    "Top-rated for Indian Sweets, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/57_Best%20in%20Indian%20Sweets2026.png",
                  theme: "",
                },
              },
              {
                attributes: {
                  description: "Top-rated for Snacks, based on user votes.",
                  imageId:
                    "brand_cards/Badges%202026/77_Best%20in%20Snacks2026.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "4.5",
          ratingCount: "11K+",
        },
        source: "GOOGLE",
        sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
      priceComparisonComms: {},
    },
    analytics: {
      context: "seo-data-6d4689bc-d8ce-4553-86b6-6b6c3fa168a6",
    },
    cta: {
      link: "https://www.swiggy.com/city/chennai/shree-mithai-chetpet-nungambakkam-rest37629",
      type: "WEBLINK",
    },
  },
];

const Body = () => {
  return (
    <div className="body">
      <div className="search-bar">search</div>
      <div className="restaurant-container">
       {resList.map((res) => 
       <RestaurantCard key={res.info.id} resData={res}/>   
    )}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

export default App;
