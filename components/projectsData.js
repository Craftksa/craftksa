const guestResidenceTitle = "The Guest Residence";
// Proposed Arabic display name pending confirmation.
export const guestResidenceTitleAr = "مشروع الضيافة السكني";
const hittinTitleAr = "مشروع حطين السكني";

export const projects = [
  {
    slug: "project-01",
    title: {
      en: "AL Aarid Private Palace",
      ar: "قصر خاص",
    },
    image: {
      src: "/assets/images/project01.webp",
      width: 1024,
      height: 1536,
    },
    detail: {
      title: {
        en: "AL Aarid Private Palace",
        ar: "قصر خاص",
      },
      intro: {
        en: "",
        ar: "مشروع قصر خاص تم إدارته بالكامل من قبل كرافت، شمل تنسيق جميع الأطراف، وضبط الجودة، ومتابعة التنفيذ يوميًا لضمان تحقيق أعلى معايير الدقة في كل مرحلة.",
      },
      heroImage: {
        src: "/assets/images/project01.webp",
        alt: {
          en: "Main hero image of AL Aarid Private Palace",
          ar: "الصورة الرئيسية لمشروع القصر الخاص في العارض",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Riyadh, Saudi Arabia - AL Aarid",
          ar: "المملكة العربية السعودية، الرياض - العارض",
        },
        preview: { ar: "الرياض — حي العارض" },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة مشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Land Area",
            ar: "مساحة الأرض",
          },
          value: {
            en: "1,500 m²",
            ar: "1,500 م²",
          },
        },
        {
          icon: "area",
          label: {
            en: "Built-up Area",
            ar: "مساحة البناء",
          },
          value: {
            en: "340 m²",
            ar: "340 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
  {
    slug: "project-02",
    title: {
      en: "Luxury Residential Villa",
      // Use the existing district-based label until the official name and property type are confirmed.
      ar: "مشروع الملقا",
    },
    image: {
      src: "/assets/images/project02.webp",
      width: 7680,
      height: 5114,
    },
    detail: {
      title: {
        en: "Luxury Residential Villa",
        ar: "مشروع الملقا",
      },
      intro: {
        en: "A luxury residential palace in Al Malqa district, Riyadh, combining modern architectural design with the highest standards of quality and execution to deliver an elevated residential experience defined by luxury and precision in every detail.",
        ar: "مشروع قصر خاص تم إدارته بالكامل من قبل كرافت، شمل تنسيق جميع الأطراف، وضبط الجودة، ومتابعة التنفيذ يوميًا لضمان تحقيق أعلى معايير الدقة في كل مرحلة.",
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Riyadh, Saudi Arabia - Al Malqa District",
          ar: "المملكة العربية السعودية، الرياض - حي الملقا",
        },
        preview: { ar: "الرياض — حي الملقا" },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة مشاريع",
        },
      },
      heroImage: {
        src: "/assets/images/project02.webp",
        alt: {
          en: "Main hero image of Al Malqa Private Estate",
          ar: "الصورة الرئيسية لمشروع الملقا",
        },
      },
      heroOverlay: {
        title: {
          en: "Al Malqa Private Estate",
          ar: "Al Malqa Private Estate",
        },
        subtitle: {
          en: "Riyadh, Saudi Arabia",
          ar: "Riyadh, Saudi Arabia",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Land Area",
            ar: "مساحة الأرض",
          },
          value: {
            en: "1,050 m²",
            ar: "1,050 م²",
          },
        },
        {
          icon: "area",
          label: {
            en: "Built-up Area",
            ar: "مساحة البناء",
          },
          value: {
            en: "2,350 m²",
            ar: "2,350 م²",
          },
        },
      ],
      sections: [
        {
          id: "inspiration",
          label: {
            en: "",
            ar: "",
          },
          text: {
            en: "",
            ar: "",
          },
          images: [
            {
              src: "/assets/images/project02_02.webp",
              alt: {
                en: "Architectural view from the luxury residential villa project",
                ar: "مشهد معماري من مشروع الفيلا السكنية الفاخرة",
              },
            },
            {
              src: "/assets/images/project02_03.webp",
              alt: {
                en: "Execution detail from the luxury residential villa project",
                ar: "تفصيل تنفيذي من مشروع الفيلا السكنية الفاخرة",
              },
            },
          ],
        },
        {
          id: "concept",
          label: {
            en: "",
            ar: "",
          },
          text: {
            en: "",
            ar: "",
          },
          images: [
            {
              src: "/assets/images/project02_01.webp",
              alt: {
                en: "Interior view from the luxury residential villa project",
                ar: "مشهد داخلي من مشروع الفيلا السكنية الفاخرة",
              },
            },
            {
              src: "/assets/images/project02_02.webp",
              alt: {
                en: "Closing visual from the luxury residential villa project",
                ar: "صورة ختامية من مشروع الفيلا السكنية الفاخرة",
              },
            },
          ],
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [
          {
            src: "/assets/images/malqa_logo.webp",
            alt: {
              en: "Malqa logo",
              ar: "شعار الملقا",
            },
          },
        ],
      },
    },
  },
  {
    slug: "project-03",
    title: {
      en: guestResidenceTitle,
      ar: guestResidenceTitleAr,
    },
    image: {
      src: "/assets/images/project03.webp",
      width: 1024,
      height: 1024,
    },
    detail: {
      title: {
        en: guestResidenceTitle,
        ar: guestResidenceTitleAr,
      },
      intro: {
        en: "A modern luxury palace delivered by Craft with exceptional precision, premium materials, and a refined residential experience that reflects elegance and distinction.",
        ar: "قصر عصري فاخر من تنفيذ كرافت، يجمع بين دقة التنفيذ والمواد الفاخرة والتشطيبات الراقية ليقدم تجربة سكنية استثنائية تعكس الأناقة والتميز.",
      },
      heroImage: {
        src: "/assets/images/project03.webp",
        alt: {
          en: "Main hero image of The Guest Residence",
          ar: `الصورة الرئيسية — ${guestResidenceTitleAr}`,
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Riyadh, Saudi Arabia",
          ar: "المملكة العربية السعودية، الرياض",
        },
        preview: { ar: "الرياض" },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Land Area",
            ar: "مساحة الأرض",
          },
          value: {
            en: "1,500 m²",
            ar: "1,500 م²",
          },
        },
        {
          icon: "area",
          label: {
            en: "Built-up Area",
            ar: "مساحة البناء",
          },
          value: {
            en: "340 m²",
            ar: "340 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
  {
    slug: "project-04",
    title: {
      en: "Hittin Residence",
      ar: hittinTitleAr,
    },
    image: {
      src: "/assets/images/project04.webp",
      width: 1024,
      height: 1536,
    },
    detail: {
      title: {
        en: "Hittin Residence",
        ar: hittinTitleAr,
      },
      intro: {
        en: "A luxurious and elegant residential palace executed by Craft with premium finishes, precise delivery, and an exceptional living experience defined by quality and distinction.",
        ar: "مشروع قصر خاص تم إدارته بالكامل من قبل كرافت، شمل تنسيق جميع الأطراف، وضبط الجودة، ومتابعة التنفيذ يوميًا لضمان تحقيق أعلى معايير الدقة في كل مرحلة.",
      },
      heroImage: {
        src: "/assets/images/project04.webp",
        alt: {
          en: "Main hero image of Craft's luxury residential palace project",
          ar: "الصورة الرئيسية لمشروع القصر السكني الفاخر من تنفيذ كرافت",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Riyadh, Saudi Arabia - Hittin District",
          ar: "المملكة العربية السعودية، الرياض - حي حطين",
        },
        preview: { ar: "الرياض — حي حطين" },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة مشاريع",
        },
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Total Area",
            ar: "المساحة الإجمالية",
          },
          value: {
            en: "1,375 m²",
            ar: "1,375 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [
          {
            src: "/assets/images/malqa_logo.webp",
            alt: {
              en: "Malqa logo",
              ar: "شعار الملقا",
            },
          },
        ],
      },
    },
  },
  {
    slug: "project-05",
    title: {
      en: "Private villa",
      ar: "فيلا خاصة",
    },
    image: {
      src: "/assets/images/project05.webp",
      width: 1024,
      height: 1536,
    },
    detail: {
      title: {
        en: "Private villa",
        ar: "فيلا خاصة",
      },
      intro: {
        en: "",
        ar: "",
      },
      preserveIntroSpace: true,
      heroImage: {
        src: "/assets/images/project05.webp",
        alt: {
          en: "Main hero image of Private villa",
          ar: "الصورة الرئيسية لمشروع فيلا خاصة",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Al Qassim - Buraidah",
          ar: "القصيم - بريدة",
        },
        preview: { ar: "بريدة — القصيم" },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Area",
            ar: "المساحة",
          },
          value: {
            en: "930 m²",
            ar: "930 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
  {
    slug: "project-06",
    title: {
      en: "Qassim Private Residence",
      ar: "مسكن خاص",
    },
    image: {
      src: "/assets/images/project06.webp",
      width: 1024,
      height: 1536,
    },
    detail: {
      title: {
        en: "Qassim Private Residence",
        ar: "مسكن خاص",
      },
      intro: {
        en: "",
        ar: "",
      },
      preserveIntroSpace: true,
      heroImage: {
        src: "/assets/images/project06.webp",
        alt: {
          en: "Main hero image of Qassim Private Residence",
          ar: "الصورة الرئيسية لمشروع المسكن الخاص في القصيم",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Al Qassim - Buraidah",
          ar: "القصيم - بريدة",
        },
        preview: { ar: "بريدة — القصيم" },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Land Area",
            ar: "مساحة الأرض",
          },
          value: {
            en: "23,000 m²",
            ar: "23,000 م²",
          },
        },
        {
          icon: "area",
          label: {
            en: "Built-up Area",
            ar: "مساحة البناء",
          },
          value: {
            en: "8,480 m²",
            ar: "8,480 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
  {
    slug: "project-07",
    title: {
      en: "Qassim palace",
      ar: "قصر القصيم",
    },
    image: {
      src: "/assets/images/project07.webp",
      width: 1024,
      height: 1536,
    },
    detail: {
      title: {
        en: "Qassim palace",
        ar: "قصر القصيم",
      },
      intro: {
        en: "",
        ar: "",
      },
      preserveIntroSpace: true,
      heroImage: {
        src: "/assets/images/project07.webp",
        alt: {
          en: "Main hero image of Qassim palace",
          ar: "الصورة الرئيسية لمشروع قصر القصيم",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Al Qassim",
          ar: "القصيم",
        },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Area",
            ar: "المساحة",
          },
          value: {
            en: "1,180 m²",
            ar: "1,180 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
  {
    slug: "project-08",
    title: {
      en: "Private villa",
      ar: "فيلا خاصة",
    },
    image: {
      src: "/assets/images/project08.webp",
      width: 1122,
      height: 1402,
    },
    detail: {
      title: {
        en: "Private villa",
        ar: "فيلا خاصة",
      },
      intro: {
        en: "",
        ar: "",
      },
      preserveIntroSpace: true,
      heroImage: {
        src: "/assets/images/project08.webp",
        alt: {
          en: "Main hero image of Private villa",
          ar: "الصورة الرئيسية لمشروع فيلا خاصة",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Al Qassim",
          ar: "القصيم",
        },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Area",
            ar: "المساحة",
          },
          value: {
            en: "740 m²",
            ar: "740 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
  {
    slug: "project-09",
    title: {
      en: "Private villa",
      ar: "فيلا خاصة",
    },
    image: {
      src: "/assets/images/project09.webp",
      width: 1122,
      height: 1402,
    },
    detail: {
      title: {
        en: "Private villa",
        ar: "فيلا خاصة",
      },
      intro: {
        en: "",
        ar: "",
      },
      preserveIntroSpace: true,
      heroImage: {
        src: "",
        alt: {
          en: "Main hero image of Private villa",
          ar: "الصورة الرئيسية لمشروع فيلا خاصة",
        },
      },
      location: {
        label: {
          en: "Location",
          ar: "الموقع",
        },
        value: {
          en: "Al Qassim",
          ar: "القصيم",
        },
      },
      workScope: {
        label: {
          en: "Scope of Work",
          ar: "نطاق العمل",
        },
        value: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
      },
      infoHeading: {
        en: "Areas",
        ar: "المساحات",
      },
      infoItems: [
        {
          icon: "area",
          label: {
            en: "Land Area",
            ar: "مساحة الارض",
          },
          value: {
            en: "960 m²",
            ar: "960 م²",
          },
        },
      ],
      designers: {
        label: {
          en: "Architecture",
          ar: "المصمم المعماري",
        },
        logos: [],
      },
    },
  },
];
