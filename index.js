const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();
const port = 3000;

app.use(express.static('public'));

const CATEGORY_MAP = {
    "TV1": "General Entertainment (Malay)", "TV2": "General Entertainment (Malay)", "TV3": "General Entertainment (Malay)",
    "TV6": "General Entertainment (Malay)", "DidikTV": "General Entertainment (Malay)", "TVS": "General Entertainment (Malay)",
    "Okey": "General Entertainment (Malay)", "Alhijrah": "General Entertainment (Malay)", "Oasis": "General Entertainment (Malay)",
    "Ceria": "General Entertainment (Malay)", "Ria": "General Entertainment (Malay)", "Astro Prima": "General Entertainment (Malay)",
    "Astro Citra": "General Entertainment (Malay)", "BOO": "General Entertainment (Malay)", "Unifi Degup": "General Entertainment (Malay)",
    "Dunia Sinema HD": "General Entertainment (Malay)", "Unifi Siar": "General Entertainment (Malay)",
    "World Cup": "Sports", "Arena": "Sports", "Sukan": "Sports", "Astro Arena": "Sports", "Astro Grandstand": "Sports",
    "Astro Premier League": "Sports", "Astro Football": "Sports", "Astro Badminton": "Sports", "Astro Sports Plus": "Sports",
    "Unifi Sports": "Sports", "SPOTV": "Sports", "beIN": "Sports", "Premier Sports": "Sports", "Astro Cricket": "Sports", "Golf Channel": "Sports",
    "HBO": "Movies & Premium Entertainment", "Cinemax": "Movies & Premium Entertainment", "AXN": "Movies & Premium Entertainment",
    "Rock Entertainment": "Movies & Premium Entertainment", "Rock Action": "Movies & Premium Entertainment", "MN Plus": "Movies & Premium Entertainment",
    "MNX": "Movies & Premium Entertainment", "Movies Now HD": "Movies & Premium Entertainment", "Paramount Network": "Movies & Premium Entertainment",
    "MovieSphere": "Movies & Premium Entertainment", "Warner": "Movies & Premium Entertainment", "HITS": "Movies & Premium Entertainment",
    "Miramax HD": "Movies & Premium Entertainment",
    "tvN": "Korean & Asian Entertainment", "One HD": "Korean & Asian Entertainment", "KBS World": "Korean & Asian Entertainment", "K-Plus HD": "Korean & Asian Entertainment",
    "History": "Documentary & Knowledge", "Discovery": "Documentary & Knowledge", "Lifetime": "Documentary & Knowledge", "Animal Planet": "Documentary & Knowledge",
    "Love Nature": "Documentary & Knowledge", "BBC Earth": "Documentary & Knowledge",
    "HGTV": "Lifestyle, Home & Food", "TLC": "Lifestyle, Home & Food", "Asian Food Network": "Lifestyle, Home & Food",
    "Astro Tutor TV SMK": "Education",
    "Awani": "News", "Berita": "News", "Bernama": "News", "Al Jazeera": "News", "BBC News": "News", "CNA": "News", "CNN": "News",
    "Hua Hee Dai": "Chinese Entertainment", "iQIYI": "Chinese Entertainment", "Astro AEC": "Chinese Entertainment", "Astro On Demand": "Chinese Entertainment",
    "Celestial": "Chinese Entertainment", "Astro QJ": "Chinese Entertainment",
    "Zee Cinema": "Hindi Entertainment", "Colors Hindi": "Hindi Entertainment",
    "Astro Vaanavil": "Tamil Entertainment", "Astro Vinmeen": "Tamil Entertainment", "Sun Music": "Tamil Entertainment", "Sun TV": "Tamil Entertainment",
    "Astro Adithya": "Tamil Entertainment", "Star Vijay": "Tamil Entertainment", "Colors Tamil": "Tamil Entertainment", "ABO Movies": "Tamil Entertainment", "Zee Tamil": "Tamil Entertainment",
    "Cartoon Network": "Kids & Family", "Nickelodeon": "Kids & Family", "Nick Jr": "Kids & Family", "Moonbug Kids": "Kids & Family"
};

app.get('/api/channels', async (req, res) => {
    try {
        const { data } = await axios.get('https://www.tvmalaysia.live');
        const $ = cheerio.load(data);
        let channels = [];
        $('a').each((i, el) => {
            const name = $(el).attr('title');
            const linkRaw = $(el).attr('href');
            if (name && linkRaw && linkRaw.includes('/channel/')) {
                let category = "General";
                for (let key in CATEGORY_MAP) { if (name.includes(key)) category = CATEGORY_MAP[key]; }
                channels.push({ 
                    name, 
                    link: linkRaw.startsWith('http') ? linkRaw : 'https://www.tvmalaysia.live' + linkRaw, 
                    logo: $(el).find('img').attr('src'), 
                    category 
                });
            }
        });
        res.json(channels);
    } catch (e) { res.status(500).json({ error: "Scraping failed" }); }
});

app.listen(port, () => console.log('Server running at http://localhost:' + port));

