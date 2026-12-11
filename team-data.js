"use strict";

/* =====================================================================
   Team data.
   gender: "f" -> pink theme (same as Naidelyn's page), "m" -> light blue theme.
   role: "manager" | "lead" | "member". leads report to the manager.
   photo: optional file in images/team/people/ (falls back to initials).
   Interest "img" values refer to files in images/team/.
   ===================================================================== */
const TEAM = [
  {
    id: "laiza", name: "Lai", photo: "Laiza.jpg", gender: "f", role: "manager",
    tagline: "Our manager",
    message: "Thank you for guiding the team with so much care. Wishing you a calm, bright and merry season.",
    interests: [
      { img: "universe", title: "The universe", text: "Always looking up" },
      { img: "ocean", title: "The ocean", text: "Deep and endless" },
      { img: "fractal", title: "Fractals", text: "Beautiful patterns" },
      { img: "camera", title: "Photography", text: "Capturing moments" },
      { img: "headphones", title: "Music", text: "Always on" },
      { img: "books", title: "Books", text: "Stories and ideas" }
    ]
  },
  {
    id: "srini", name: "Srini", photo: "Srini.jpg", gender: "m", role: "lead",
    tagline: "Team lead",
    message: "Thanks for leading by example. Wishing you and your family a wonderful holiday season.",
    interests: [
      { img: "travel", title: "Travelling", text: "New places, new stories" },
      { img: "beach", title: "Beach days", text: "Quality time with family" },
      { img: "stadium", title: "Weekend sports", text: "Always watching" },
      { img: "family", title: "Family & colleagues", text: "Time well spent" }
    ]
  },
  {
    id: "sapan", name: "Sapan", photo: "Sapan.png", gender: "m", role: "lead",
    tagline: "Team lead",
    message: "Thanks for keeping everything running smoothly. Enjoy the road ahead and a very merry Christmas.",
    interests: [
      { img: "kitchengarden", title: "Kitchen gardening", text: "Fresh from home" },
      { img: "roadtrip", title: "Road trips", text: "Driving is the fun part" },
      { img: "running", title: "Morning jogging", text: "Early and energized" },
      { img: "organizedhome", title: "An organised home", text: "Everything in its place" }
    ]
  },
  {
    id: "vikas", name: "Vikas", photo: "Vikas.jpg", gender: "m", role: "lead",
    tagline: "Team lead",
    message: "Thanks for the support and good energy. May the season bring you peace and wonderful views.",
    interests: [
      { img: "family", title: "Loved ones", text: "Family and friends first" },
      { img: "cultures", title: "Cultures", text: "Always learning" },
      { img: "mountains", title: "Mountains", text: "Big views" },
      { img: "beach", title: "Beaches", text: "Sun and sea" },
      { img: "greenery", title: "Greenery", text: "The beauty of nature" },
      { img: "headphones", title: "Music", text: "Good tunes" }
    ]
  },
  {
    id: "adrian", name: "Adri", photo: "Adrian.jpg", gender: "m", role: "member",
    tagline: "Team member",
    message: "Wishing you great coffee, great tacos and great music this Christmas.",
    interests: [
      { img: "mountains", title: "Mountains", text: "Up high" },
      { img: "nature", title: "Nature", text: "Fresh air" },
      { img: "tacos", title: "Tacos", text: "Always a yes" },
      { img: "pizza", title: "Pizza", text: "Any day" },
      { img: "beer", title: "Beer", text: "Cheers" },
      { img: "coffee", title: "Coffee", text: "Absolutely loved" },
      { img: "guitar", title: "Music", text: "Guitar, The Warning, Bandalos Chinos, Perrozompopo" }
    ]
  },
  {
    id: "alejandro-f", name: "Ale F.", photo: "Alejandro F..png", gender: "m", role: "member",
    tagline: "Team member",
    message: "May your Christmas be out of this world. Save some carnitas for the grill!",
    interests: [
      { img: "saturn", title: "Saturn", text: "Favorite planet" },
      { img: "pillars", title: "Pillars of Creation", text: "Eagle Nebula" },
      { img: "chilaquiles", title: "Chilaquiles verdes", text: "A true favorite" },
      { img: "sushi", title: "Sushi", text: "Always a good idea" },
      { img: "grill", title: "Carnitas asadas", text: "Two grills ready" },
      { img: "spooky", title: "Dark & spooky", text: "Gloomy is good" }
    ]
  },
  {
    id: "alejandro-g", name: "Ale G.", photo: "Alejandro G..png", gender: "m", role: "member",
    tagline: "Team member",
    message: "Wishing you strong beats, good books and a very merry Christmas.",
    interests: [
      { img: "headphones", title: "Strong beats", text: "Music with a good rhythm" },
      { img: "gallopinto", title: "Gallo pinto", text: "With chicharron" },
      { img: "pizza", title: "Pizza", text: "All kinds" },
      { img: "soccer", title: "Soccer", text: "A favorite sport" },
      { img: "badminton", title: "Badminton", text: "Fast and fun" },
      { img: "history", title: "History & economics", text: "Learning and innovation" },
      { img: "poetry", title: "Poetry", text: "Words that stay" }
    ]
  },
  {
    id: "daniel", name: "Dani", photo: "Daniel.png", gender: "m", role: "member",
    tagline: "Team member",
    message: "Wishing you sweet treats, good games and plenty of Dr Pepper this holiday.",
    interests: [
      { img: "fantasy", title: "Fantasy books", text: "Other worlds" },
      { img: "redpanda", title: "Red pandas", text: "The best animal" },
      { img: "chocolate", title: "Anything sweet", text: "Dessert first" },
      { img: "drpepper", title: "Dr Pepper", text: "Favorite soda" },
      { img: "hawaiian", title: "Hawaiian pizza", text: "Pineapple stays" },
      { img: "boardgames", title: "Board games", text: "Roll the dice" },
      { img: "running", title: "Running & soccer", text: "Staying active" },
      { img: "camera", title: "Photos", text: "Now and then" }
    ]
  },
  {
    id: "demetrius", name: "Demetrius", photo: "Demetrious.png", gender: "m", role: "member",
    tagline: "Team member",
    message: "Wishing you great adventures, a few strikes and plenty of time with family and friends this Christmas.",
    interests: [
      { img: "books", title: "Books", text: "Always reading" },
      { img: "traveling", title: "Traveling", text: "Exploring new places" },
      { img: "bowling", title: "Bowling", text: "Going for strikes" },
      { img: "pool", title: "Shooting pool", text: "Rack 'em up" },
      { img: "explore", title: "Trying new things", text: "Always down for something new" },
      { img: "family", title: "Family & friends", text: "Enjoying life together" }
    ]
  },
  {
    id: "jourguen", name: "Jour", photo: "Jourguen.jpg", gender: "m", role: "member",
    tagline: "Team member",
    message: "Happy holidays! Time for games, great music and some well-earned rest with the dachshunds.",
    interests: [
      { img: "gym", title: "Gym", text: "Treadmill & training" },
      { img: "mtbike", title: "Mountain biking", text: "Off the road" },
      { img: "programming", title: "Programming & monitoring", text: "Deep into it" },
      { img: "videogames", title: "Gaming with friends", text: "GTA VI and more" },
      { img: "dachshund", title: "Dachshunds", text: "Two little ones" },
      { img: "aurora", title: "Aurora borealis", text: "And aqua LED lights" },
      { img: "headphones", title: "Trap, rap & emo rap", text: "12 hours a day" }
    ]
  },
  {
    id: "andrea", name: "Andy", photo: "Andrea.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you blooming gardens, colorful beads and a warm cup of coffee this Christmas.",
    interests: [
      { img: "garden", title: "Gardening", text: "Tending to her plants" },
      { img: "watercolor", title: "Watercolors", text: "Painting for joy" },
      { img: "embroidery", title: "Embroidery", text: "Stitch by stitch" },
      { img: "beads", title: "Bracelets", text: "Wire, beads and stones" },
      { img: "coffee", title: "Coffee", text: "A daily love" },
      { img: "chocolate", title: "Dark chocolate", text: "Dark or semi-sweet" }
    ]
  },
  {
    id: "gabriela", name: "Gabi", photo: "Gabriela.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you new adventures, great shawarma and many more places to explore.",
    interests: [
      { img: "aerial", title: "Contortion & aerial", text: "Circus disciplines" },
      { img: "hiking", title: "Hiking", text: "Exploring Costa Rica" },
      { img: "languages", title: "Languages", text: "Portuguese is a favorite" },
      { img: "boardgames", title: "Board games", text: "With the family" },
      { img: "shawarma", title: "Shawarma", text: "Current favorite" },
      { img: "headphones", title: "R&B", text: "A bit of everything" }
    ]
  },
  {
    id: "gimena", name: "Gime", photo: "Gimena.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Happy birthday month and Merry Christmas! Wishing you sunny days, cookies and many photos.",
    interests: [
      { img: "family", title: "Family time", text: "Nephew, cousins and mom" },
      { img: "gym", title: "Workouts with mom", text: "Together is better" },
      { img: "sunset", title: "Sunsets", text: "Sunny but not too hot" },
      { img: "cookies", title: "Decorating cookies", text: "Sweet creativity" },
      { img: "movies", title: "Movies", text: "Cozy nights" },
      { img: "instantcamera", title: "Instant photos", text: "Photo albums forever" },
      { img: "harrystyles", title: "Harry Styles", text: "A huge fan" }
    ]
  },
  {
    id: "kanika", name: "Kanika", photo: "Kanika.png", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you peaceful days, green gardens and lots of family time this season.",
    interests: [
      { img: "nature", title: "Nature & greenery", text: "Peace in green" },
      { img: "garden", title: "Gardening", text: "Growing things" },
      { img: "travel", title: "Quiet travel", text: "Slow and calm" },
      { img: "family", title: "Family", text: "Time together" }
    ]
  },
  {
    id: "millena", name: "Millena", photo: "Millena.jpg", gender: "f", role: "lead",
    tagline: "Team lead",
    message: "Wishing you soft pink moments, blooming gardens and a very romantic Christmas.",
    interests: [
      { img: "pinkflowers", title: "Pink touches", text: "Subtle and sweet" },
      { img: "garden", title: "Gardens", text: "Garden-themed scenery" },
      { img: "romance", title: "Classic romance", text: "Timeless stories" },
      { img: "headphones", title: "Music", text: "Always there" },
      { img: "travel", title: "Travel", text: "Next stop?" }
    ]
  },
  {
    id: "nivitha", name: "Nivitha", photo: "Nivitha.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you beautiful sunrises, green plants and lots of fun with friends.",
    interests: [
      { img: "plants", title: "Plant collection", text: "Always one more" },
      { img: "garden", title: "Gardening", text: "Green thumb" },
      { img: "travel", title: "Travelling", text: "New places" },
      { img: "woods", title: "Walks in the woods", text: "Fresh and quiet" },
      { img: "sunrise", title: "Sunrises & sunsets", text: "Golden hours" }
    ]
  },
  {
    id: "rocio", name: "Roci", photo: "Rocio.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you sunny beaches, great music and a very merry, warm Christmas.",
    interests: [
      { img: "anime", title: "Anime & K-dramas", text: "And sitcoms too" },
      { img: "headphones", title: "Music", text: "Latin lately" },
      { img: "gym2", title: "Gym & running", text: "Staying strong" },
      { img: "beach", title: "Beaches", text: "Summer all year" },
      { img: "family", title: "Family & friends", text: "Best company" }
    ]
  },
  {
    id: "ru", name: "Ru", photo: "Ru.jpg", gender: "m", role: "member",
    tagline: "Team member",
    message: "",
    interests: []
  },
  {
    id: "valery", name: "Vale", photo: "Valery.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you new cultures, new flavors and the world at your feet. Merry Christmas!",
    interests: [
      { img: "lego", title: "Legos", text: "Building joy" },
      { img: "cultures", title: "New cultures", text: "And new food" },
      { img: "headphones", title: "Music", text: "A big love" },
      { img: "movies", title: "Rom-coms", text: "Favorite movies" },
      { img: "gym2", title: "Gym & friends", text: "Her way to de-stress" },
      { img: "traveling", title: "Around the world", text: "The big dream" }
    ]
  },
  {
    id: "yanit", name: "Yanit", photo: "Yanit.jpg", gender: "f", role: "member",
    tagline: "Team member",
    message: "Wishing you dancing, mimosas and a magical Christmas worthy of Middle-earth.",
    interests: [
      { img: "headphones", title: "Music", text: "All genres" },
      { img: "dance", title: "Dance", text: "Her favorite thing" },
      { img: "movies", title: "Movies", text: "IT (Eso) and more" },
      { img: "lotr", title: "Lord of the Rings", text: "And Rings of Power" },
      { img: "wine", title: "Wine", text: "A favorite" },
      { img: "mimosa", title: "Mimosas", text: "Cheers" }
    ]
  }
];

