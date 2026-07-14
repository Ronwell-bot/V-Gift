// ================================================
// LOFI LOVE OS - CONFIGURATION FILE
// ================================================
// Edit this file to personalize your OS!
// All paths are relative to the index.html location
// ================================================

const LOFI_CONFIG = {
    // ===== USER INFO =====
    users: {
        akirah: {
            name: "Akirah",
            avatar: "assets/images/0d43f056-7b3c-4dff-b659-a9a0ed0b3d37.jpg"
        },
        jewelle: {
            name: "Jewelle",
            avatar: "assets/images/3359bb77-de2b-4b79-a516-67121f9e92e6.jpg"
        },
        mybaby: {
            name: "My Baby",
            avatar: "assets/images/1a170a78-8a69-4684-a333-b10cf1089d35.jpg"
        }
    },

    // ===== WALLPAPERS =====
    // Add image paths or video paths for desktop wallpaper slideshow
    wallpapers: [
        {
            type: "image",
            src: "assets/images/35ba2ca7-1d33-450a-94be-cc04749bd84e.jpg",
            duration: 10000
        },
        {
            type: "image",
            src: "assets/images/37fd04b0-f459-4249-b07c-1bfe995e04b6.jpg",
            duration: 10000
        },
        {
            type: "image",
            src: "assets/images/4c88d676-8344-437c-b987-9d3550cebd93.jpg",
            duration: 10000
        }
    ],

    // ===== MUSIC PLAYLIST =====
    musicPlaylist: [
        {
            title: "Photograph",
            artist: "Ed Sheeran",
            album: "x",
            cover: "assets/images/534fbb61-6fa5-4382-b499-80148ed7d944.jpg",
            src: "assets/music/Ed Sheeran - Photograph.mp3"
        },
        {
            title: "Sailor Song",
            artist: "Gigi Perez",
            album: "Sailor Song",
            cover: "assets/images/6413a0d9-c898-4c52-b07a-845b1518c6f0.jpg",
            src: "assets/music/Gigi Perez - Sailor Song.mp3"
        },
        {
            title: "I Love You, I'm Sorry",
            artist: "Gracie Abrams",
            album: "I Love You, I'm Sorry",
            cover: "assets/images/6d833a43-ea67-4677-a034-0e44a5b3a668.jpg",
            src: "assets/music/Gracie Abrams - I Love You, I'm Sorry (all versions).mp3"
        },
        {
            title: "Sad Song",
            artist: "We The Kings",
            album: "Somewhere Somehow",
            cover: "assets/images/77a732e8-a96f-4e8a-83dc-cec671a3d0b7.jpg",
            src: "assets/music/We The Kings - Sad Song.mp3"
        },
        {
            title: "Kalapastangan",
            artist: "fitterkarma",
            album: "fitterkarma",
            cover: "assets/images/7a6046b8-3988-44f6-a6a6-fbe8eb686167.jpg",
            src: "assets/music/fitterkarma - Kalapastangan.mp3"
        },
        {
            title: "Pag-Ibig ay Kanibalismo II",
            artist: "fitterkarma",
            album: "fitterkarma",
            cover: "assets/images/7d7600ab-be3d-41ce-8ce0-895f03355674.jpg",
            src: "assets/music/fitterkarma - Pag-Ibig ay Kanibalismo II.mp3"
        },
        {
            title: "You Love Me",
            artist: "Kimya Dawson",
            album: "You Love Me",
            cover: "assets/images/8e62c73a-a216-44fc-88ce-3fc7ab3b3c58.jpg",
            src: "assets/music/Kimya Dawson - You Love Me.mp3"
        }
    ],

    // ===== PHOTO GALLERY =====
    photos: [
        {
            src: "assets/images/9e6e9bbb-c390-40dc-b9e4-7053d12615f8.jpg",
            caption: "Our first date 💕",
            date: "2023-08-15"
        },
        {
            src: "assets/images/afb3c1da-1488-4dda-bc72-f8b9ec414ca6.jpg",
            caption: "That beautiful sunset",
            date: "2023-09-20"
        },
        {
            src: "assets/images/b0bdddd2-31ed-47d3-9b10-f9f4d385d579.jpg",
            caption: "Just us being silly",
            date: "2023-10-05"
        },
        {
            src: "assets/images/bd596210-f6e3-4468-bb85-9577bde36052.jpg",
            caption: "I'll never forget this moment",
            date: "2023-11-12"
        },
        {
            src: "assets/images/c9644190-fff8-4d3d-8094-abbd285aea29.jpg",
            caption: "This moment right here 💖",
            date: "2024-01-20"
        },
        {
            src: "assets/images/d2972437-4fbd-4410-a621-9bf4cf51be86.jpg",
            caption: "You make everything better",
            date: "2024-02-14"
        },
        {
            src: "assets/images/da380ba2-1664-441c-a515-f9672ad98448.jpg",
            caption: "Forever grateful for you 🌸",
            date: "2024-03-10"
        },
        {
            src: "assets/images/dd876360-a79b-4c46-b3c4-e84e9c6033f2.jpg",
            caption: "My favorite person ✨",
            date: "2024-04-05"
        }
    ],

    // ===== OUR TRIPS =====
    trips: [
        {
            name: "Nagcarlan Trip",
            date: "2024-04-16",
            photos: [
                "assets/images/1a170a78-8a69-4684-a333-b10cf1089d35.jpg",
                "assets/images/e755f75b-c340-47cd-88b2-aecd62b90e18.jpg"
            ],
            description: "The trip that brought us closer. We need to do this again. 🌄"
        },
        {
            name: "Enchanted Kingdom Trip",
            date: "2024-01-05",
            photos: [
                "assets/images/35ba2ca7-1d33-450a-94be-cc04749bd84e.jpg",
                "assets/images/d2972437-4fbd-4410-a621-9bf4cf51be86.jpg"
            ],
            description: "As long as I am with you, it is a perfect day. ☀️"
        }
    ],

    // ===== IMPORTANT DATES =====
    importantDates: [
        {
            title: "Our First Date",
            date: "2023-08-15",
            type: "anniversary",
            description: "The prom that started everything 💫"
        },
        {
            title: "First Kiss",
            date: "2023-09-01",
            type: "milestone",
            description: "Still makes my heart race"
        },
        {
            title: "Our Anniversary",
            date: "2024-08-15",
            type: "anniversary",
            description: "One year of us 💕"
        },
        {
            title: "Valentine's Day",
            date: "2026-02-14",
            type: "upcoming",
            description: "Will you be my Valentine? 💝"
        }
        // Add more dates here
    ],

    // ===== OUR FAVORITE THINGS =====
    favorites: {
        "Our Songs": [
            "Sad Song - We The Kings",
            "That playlist you made me",
            "The song that was playing when we first danced"
        ],
        "Our Places": [
            "That coffee shop we always go to",
            "The bench at the park",
            "Nagcarlan - we need to go back"
        ],
        "Our Inside Jokes": [
            "Remember when...",
            "That thing you always say",
            "Our secret language"
        ],
        "Things I Love About You": [
            "Your smile that lights up everything",
            "How you laugh at my bad jokes",
            "The way you make me feel safe",
            "Your kindness to everyone",
            "How beautiful you are, inside and out"
        ]
    },

    // ===== FUTURE DESTINATIONS =====
    destinations: [
        {
            name: "Japan",
            image: "assets/images/6d833a43-ea67-4677-a034-0e44a5b3a668.jpg",
            description: "Cherry blossoms, ramen, and us exploring Tokyo together 🌸",
            wishlist: true
        },
        {
            name: "Paris",
            image: "assets/images/77a732e8-a96f-4e8a-83dc-cec671a3d0b7.jpg",
            description: "The city of love - we belong there 🗼",
            wishlist: true
        },
        {
            name: "Maldives",
            image: "assets/images/7a6046b8-3988-44f6-a6a6-fbe8eb686167.jpg",
            description: "Crystal clear waters and just the two of us 🏝️",
            wishlist: true
        },
        {
            name: "Iceland",
            image: "assets/images/7d7600ab-be3d-41ce-8ce0-895f03355674.jpg",
            description: "Northern lights under the stars together ✨",
            wishlist: false
        }
    ],

    // ===== JOURNAL ENTRIES =====
    // These will be stored in localStorage and can be added through the app
    // Initial sample entries:
    journalEntries: [
        {
            id: 1,
            title: "Why I Love You",
            content: "There are so many reasons, I don't know where to start...",
            date: "2024-01-15",
            timestamp: 1705334400000
        },
        {
            id: 2,
            title: "Things I Want to Say",
            content: "Sometimes words fail me, but my heart knows...",
            date: "2024-02-10",
            timestamp: 1707561600000
        }
    ],

    // ===== FINANCIAL DATA =====
    // Sample data - will be managed through the app
    financialData: {
        transactions: [
            {
                id: 1,
                type: "expense",
                category: "Dates",
                amount: 500,
                description: "Dinner at our favorite place",
                date: "2024-02-10"
            },
            {
                id: 2,
                type: "expense",
                category: "Gifts",
                amount: 1200,
                description: "That thing you wanted",
                date: "2024-02-12"
            }
        ],
        categories: ["Dates", "Gifts", "Trips", "Food", "Entertainment", "Savings", "Other"]
    },

    // ===== PUZZLE GAME PHOTO =====
    // Photo to use for the 3x3 puzzle game
    puzzlePhoto: "assets/images/8e62c73a-a216-44fc-88ce-3fc7ab3b3c58.jpg",

    // ===== SYSTEM UPDATE (Hidden Proposal) =====
    systemUpdate: {
        title: "Valentine Patch v1.0",
        message: "A critical update is available for your Lofi Love OS.\n\nThis update includes:\n- Enhanced emotional connection protocols\n- Lifetime compatibility improvements\n- Forever together module\n\nWould you like to install this update?",
        song: "assets/music/Ed Sheeran - Photograph.mp3", // Song to play after acceptance
        proposalMessage: "Thank you for choosing this system.\n\nWill you continue running this OS with me?\n\nForever? 💕"
    },

    // ===== PLAYFUL "NO" RESPONSES =====
    // Random responses when "No" is clicked on Valentine verification
    noResponses: [
        "Why nooo? 🥺",
        "System confused… love detected though.",
        "Are you sure? My heart might buffer forever.",
        "Error 404: 'No' not compatible.",
        "You don't love me anymore?? 😭 (just kidding… maybe?)",
        "Processing rejection… just kidding, try again! 💕",
        "The system refuses to accept this answer 😊",
        "My heart.exe has stopped responding... restart? 💔",
        "But... but... 🥺👉👈"
    ]
};

// ===== DESKTOP APPS CONFIGURATION =====
const APPS = [
    {
        id: "photos",
        name: "Photographs",
        icon: "📸",
        color: "#fbbf24",
        category: "media"
    },
    {
        id: "trips",
        name: "Our Trips",
        icon: "📁",
        color: "#a5b4fc",
        category: "media"
    },
    {
        id: "musicPlayer",
        name: "Music Player",
        icon: "🎵",
        color: "#e9d5ff",
        category: "media"
    },
    {
        id: "dates",
        name: "Dates to Remember",
        icon: "📅",
        color: "#fca5a5",
        category: "memories"
    },
    {
        id: "favorites",
        name: "Our Favorite Things",
        icon: "💖",
        color: "#ffc0cb",
        category: "memories"
    },
    {
        id: "destinations",
        name: "Future Destinations",
        icon: "🗺️",
        color: "#86efac",
        category: "dreams"
    },
    {
        id: "journal",
        name: "Things I Can't Say",
        icon: "📝",
        color: "#c7d2fe",
        category: "personal"
    },
    {
        id: "financial",
        name: "Financial Tracker",
        icon: "📊",
        color: "#fcd34d",
        category: "tools"
    },
    {
        id: "games",
        name: "Games",
        icon: "🎮",
        color: "#a78bfa",
        category: "entertainment"
    },
    {
        id: "systemUpdate",
        name: "System Update",
        icon: "💝",
        color: "#fb7185",
        category: "system"
    }
];
