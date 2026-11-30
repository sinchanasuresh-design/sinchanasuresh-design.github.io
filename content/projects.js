/* ============================================================
   PROJECTS — the cards in "Selected work" on the home page.
   Order here = order on the page.

   To add a project:
   1. Copy one { ... } block below and change the text.
   2. Put 1–2 screenshots in assets/images/projects/<project>/ and list them in
      "thumbnails" (they fan out on the card).
   3. Add its case study page to index.html (copy
      templates/case-study.html). Its id must match "id" here.

   colour: fs (blue) · au (coral) · sv (mint) · hm (teal)
           — or add a new one in assets/css/tokens.css (search "pcard.c-").
   ============================================================ */
window.PROJECTS = [
  {
    "id": "work-file-share",
    "colour": "fs",
    "number": "01",
    "label": "Co-flagship",
    "title": "File Share: three upload flows, one place to move a file",
    "summary": "A risk platform for banks had split one daily job across three upload patterns and two screens. I was the only designer, with no access to users.",
    "meta": [
      [
        "Role",
        "Sole designer"
      ],
      [
        "Domain",
        "Risk & compliance"
      ],
      [
        "Status",
        "Shipped to dev"
      ]
    ],
    "thumbnailTemplate": "thumb-file-share"
  },
  {
    "id": "work-auction",
    "colour": "au",
    "number": "02",
    "label": "Co-flagship",
    "title": "Bandwidth auction: the version the client rejected",
    "summary": "I designed a live timeline of bids. The client found it confusing and asked for something simpler. What shipped, and what I think about that call now.",
    "meta": [
      [
        "Role",
        "Sole designer"
      ],
      [
        "Domain",
        "Auctions"
      ],
      [
        "Scope",
        "Admin + bidder"
      ]
    ],
    "thumbnailTemplate": "thumb-auction"
  },
  {
    "id": "work-svastha",
    "colour": "sv",
    "number": "03",
    "label": "Self-initiated",
    "title": "Svastha: health records for people who don't hold the phone",
    "summary": "Field research in rural Karnataka showed that many people weren't using the app themselves. A community health worker was using it for them.",
    "meta": [
      [
        "Role",
        "Solo, end to end"
      ],
      [
        "Domain",
        "Health, access"
      ],
      [
        "Platform",
        "Mobile"
      ]
    ],
    "thumbnails": [
      "assets/images/projects/svastha/home-asha-flat.webp",
      "assets/images/projects/svastha/qr-flat.webp"
    ]
  },
  {
    "id": "work-hobbyme",
    "colour": "hm",
    "number": "04",
    "label": "Self-initiated",
    "title": "HobbyMe: an app for picking up a new hobby",
    "summary": "Courses, live workshops and a community in one place, with progress, badges and reminders that help people keep going after the first class.",
    "meta": [
      [
        "Role",
        "Solo, end to end"
      ],
      [
        "Domain",
        "Consumer learning"
      ],
      [
        "Timeline",
        "6-week sprint"
      ]
    ],
    "thumbnails": [
      "assets/images/projects/hobbyme/walk-flat.webp",
      "assets/images/projects/hobbyme/workshop-flat.webp"
    ]
  }
];
