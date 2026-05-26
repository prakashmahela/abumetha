
import React from 'react';
import { Position, Achievement, NewsItem, VisionPillar } from './types';

export const PERSONAL_INFO = {
  name: "Abu Metha",
  titles: [
    "Advisor to Chief Minister, Nagaland",
    "Secretary General, NDPP",
    "Chairman, IDAN",
    "Associate Vice President, Athletics Federation of India"
  ],
  tagline: "A leadership profile rooted in Nagaland, focused on governance, youth opportunity, investment, cultural confidence and sports excellence.",
  bioShort: "Abu Metha is a public leader from Nagaland whose work spans government advisory responsibilities, political organisation, investment facilitation, cultural outreach and sports administration. His public profile is closely associated with youth opportunity, the Northeast's sporting potential and Nagaland's development narrative.",
  bioFull: {
    history: "Abu Metha's public life has been shaped by communication, regional identity and the need to present Nagaland with confidence on larger platforms. His background in public discourse gives his leadership style a strong narrative foundation: listen to the ground, understand the context, and communicate development in a way ordinary citizens can understand.",
    journey: "Over the years, his work has moved across journalism, political strategy, government advisory responsibilities, investment facilitation and sports administration. This range gives the portfolio a distinctive character: it is not limited to one office, but connected to the larger mission of institution-building for Nagaland and the Northeast.",
    struggles: "Leadership in a frontier state requires balancing heritage with modern aspirations, and local expectations with national and global opportunity. The challenge is to convert limited infrastructure, distance from major markets and historical perception gaps into a new story of confidence, discipline and capability.",
    visionaryPath: "Today, the profile of Abu Metha is best understood through five connected priorities: accountable governance communication, youth empowerment, sports pathways, investment-led growth and cultural diplomacy. The long-term direction is to help Nagaland become visible not as a periphery, but as a confident contributor to India's future."
  }
};

export const POSITIONS: Position[] = [
  {
    id: "advisor-cm",
    title: "Advisor to Chief Minister",
    organization: "Government of Nagaland",
    period: "Present",
    description: "Providing strategic counsel to the Chief Minister on state governance, policy formulation, and administrative efficiency.",
    longDescription: "In his capacity as the Advisor to the Honorable Chief Minister of Nagaland, Abu Metha serves as a key architect of the state's governance framework. His role involves the synthesis of complex socioeconomic data into actionable policy recommendations that align with the state's unique cultural landscape and the national development agenda. He has been pivotal in modernizing administrative protocols, ensuring that the CM's secretariat operates with transparency and 21st-century efficiency. By bridging the gap between grassroots requirements and high-level decision-making, he ensures that the vision of 'Peace and Development' is not just a slogan but a tangible reality for every Naga citizen. His work encompasses oversight of critical state projects, diplomatic coordination with central ministries, and the conceptualization of public-private partnership models that drive regional prosperity.",
    icon: "Shield"
  },
  {
    id: "sec-gen-ndpp",
    title: "Secretary General",
    organization: "NDPP",
    period: "Present",
    description: "Spearheading party strategies, grassroots mobilization, and ensuring organizational cohesion across the state.",
    longDescription: "As the Secretary General of the Nationalist Democratic Progressive Party (NDPP), Abu Metha has redefined political organizational strategy in the region. He focuses on building a party culture rooted in the principles of regional identity and progressive nationalism. His leadership has seen the implementation of digital membership drives and state-wide consultative workshops that empower the youth to take an active role in the democratic process. His strategic foresight was crucial in maintaining political stability and fostering a coalition-building approach that prioritizes state interests over partisan politics, making NDPP the definitive voice of the Naga people. Under his stewardship, the party has embraced a vision of meritocracy, ensuring that political representation is backed by intellectual depth and a commitment to grassroots development.",
    icon: "Users"
  },
  {
    id: "chairman-idan",
    title: "Chairman",
    organization: "IDAN",
    period: "Present",
    description: "Catalyzing economic growth by attracting investments and facilitating developmental projects in Nagaland.",
    longDescription: "The Investment and Development Authority of Nagaland (IDAN), under Abu Metha's chairmanship, has emerged as the state's primary engine for economic diplomacy. He has successfully positioned Nagaland as a viable destination for Foreign Direct Investment (FDI), particularly in the sectors of green energy, sustainable agriculture, and the creative economy. His 'Global Investment Roadmap' has facilitated partnerships with international chambers of commerce and diplomatic missions. IDAN's focus on creating an investor-friendly ecosystem has led to the streamlining of single-window clearances and the conceptualization of the first multi-sectoral industrial parks in the state, aiming for a self-reliant Nagaland. He continues to advocate for a 'Bottom-Up' economic model that integrates rural entrepreneurship into the global supply chain.",
    icon: "TrendingUp"
  },
  {
    id: "vp-afi",
    title: "Associate Vice President",
    organization: "Athletics Federation of India",
    period: "Present",
    description: "Promoting athletic excellence and representing Indian sports interests at national and international levels.",
    longDescription: "Representing the diverse athletic potential of the nation as an Associate Vice President of the Athletics Federation of India (AFI), Abu Metha is a tireless advocate for high-performance sports ecosystems. His mission within the AFI is to ensure that India's sports revolution reaches every corner of the country, especially the remote hills of the Northeast. He has been instrumental in aligning Indian athletic training standards with international benchmarks, advocating for scientific coaching and mental conditioning for athletes. His influence extends to the global stage, where he represents India's vision for sports as a primary tool for soft power and national pride. He is currently focused on the 'Olympic Dream' initiative, which aims to provide elite-level exposure to talented youth from rural backgrounds, ensuring that the next generation of Indian champions is truly representative of the nation's diversity.",
    icon: "Trophy"
  }
];

export const VISION_PILLARS: VisionPillar[] = [
  {
    id: "digital-nagaland",
    title: "Digital Nagaland",
    tag: "Infra",
    color: "#3b82f6",
    icon: "Zap",
    description: "Architecting a future-ready state through pervasive digital governance and state-of-the-art infrastructure.",
    longDescription: "The 'Digital Nagaland' mandate is a comprehensive blueprint for the technological modernization of the state. Under the leadership of Abu Metha, this initiative seeks to bridge the digital divide that has historically isolated the hill regions. The core objective is the deployment of high-speed fiber connectivity to every village panchayat, enabling seamless e-governance services. This transformation is not just about hardware; it is about creating a paperless administration where services like land records, health consultations, and educational resources are available at the touch of a button. Key projects include the 'Naga Smart Village' program and the development of state-wide cybersecurity frameworks to protect citizen data. By fostering a culture of digital literacy, we are ensuring that the Naga people are not just consumers of technology, but active participants in the global knowledge economy. The vision extends to creating Kohima and Dimapur as regional data hubs, attracting tech giants to set up operations in the Northeast."
  },
  {
    id: "act-east",
    title: "Act East Policy",
    tag: "Global",
    color: "#10b981",
    icon: "Globe",
    description: "Transforming Nagaland into India's vibrant gateway for commerce and diplomacy with South East Asia.",
    longDescription: "As the primary proponent of the 'Act East' vision in the state, Abu Metha has repositioned Nagaland from a peripheral state to a strategic continental bridge. This initiative focuses on leveraging Nagaland's unique geography to foster economic and cultural ties with ASEAN nations. The mandate involves the development of high-capacity road and rail networks that connect India's heartland with Myanmar and beyond. Beyond physical infrastructure, the policy emphasizes 'Cultural Diplomacy'—using Naga heritage as a soft power tool to build trust and trade with Southeast Asian neighbors. Strategic partnerships with international trade councils have already begun to open markets for Naga organic produce and handicrafts. The vision includes the establishment of Border Trade Centers and Special Economic Zones that will serve as the engine for regional prosperity, turning Nagaland into a indispensable hub for the Indo-Pacific commerce corridor."
  },
  {
    id: "youth-capital",
    title: "Youth Capital",
    tag: "Social",
    color: "#f59e0b",
    icon: "Sparkles",
    description: "Cultivating a fertile ecosystem for Naga talent in sports, tech, and the creative economy.",
    longDescription: "The 'Youth Capital' pillar is dedicated to reversing brain drain and unlocking the immense potential of Nagaland's youngest demographic. Recognizing that the youth are the state's most valuable asset, Abu Metha has spearheaded initiatives that provide world-class exposure in varied fields. This includes the establishment of the Nagaland Super League for footballers and elite athletic training centers under the AFI umbrella. In the tech sphere, the focus is on creating incubators that provide seed funding and mentorship for Naga startups. The creative economy is equally prioritized, with programs supporting Naga musicians, fashion designers, and digital artists to showcase their work on international platforms like the Adelaide Fringe. By creating a meritocratic environment where talent is nurtured and rewarded locally, this vision aims to build a self-reliant generation of leaders who will drive the state's progress for decades to come."
  },
  {
    id: "sustainable-legacy",
    title: "Sustainable Legacy",
    tag: "Eco",
    color: "#ef4444",
    icon: "Heart",
    description: "Merging ecological preservation with economic prosperity to ensure our heritage thrives eternally.",
    longDescription: "The 'Sustainable Legacy' mandate is rooted in the belief that Nagaland's growth must not come at the cost of its natural and cultural heritage. This vision integrates high-end eco-tourism with community-based conservation efforts. Abu Metha advocates for a 'Green Economy' model where local tribes are the primary stakeholders and beneficiaries of biodiversity protection. This includes promoting organic agriculture as a premium export sector and developing world-class tourism circuits that respect indigenous traditions. The policy focus is on carbon-neutral development, renewable energy adoption, and the preservation of sacred forests. By documenting and digitizing the oral traditions of Naga tribes, the initiative also ensures that the state's cultural DNA remains intact for future generations. This pillar represents a commitment to a developmental model that is ethical, resilient, and uniquely Naga—ensuring that the hills remain green and the traditions vibrant."
  }
];

export const KEY_ACHIEVEMENTS: Achievement[] = [
  {
    id: "afi-vp",
    title: "Associate Vice President",
    organization: "Athletics Federation of India",
    description: "Shaping national sports policy and representing India in the global athletic arena.",
    longDescription: "As an Associate Vice President of the Athletics Federation of India (AFI), Abu Metha has been instrumental in the strategic overhaul of India's track and field ecosystem. His tenure has focused on decentralizing training camps to identify raw talent from overlooked regions like the Northeast. By advocating for world-class coaching staff and implementing data-driven performance tracking, he contributed to the historic successes seen at recent World Championships and Asian Games. This role represents a commitment to placing Indian athletes on the global podium through scientific training methodologies and robust administrative support. His efforts have led to increased budgetary allocations for grassroots athletics and the establishment of high-performance centers in non-traditional sporting hubs.",
    icon: "Trophy"
  },
  {
    id: "idan-chairman",
    title: "Chairman",
    organization: "Investment & Development Authority of Nagaland",
    description: "Spearheading economic diplomacy and attracting global investments to the state.",
    longDescription: "Under Abu Metha's leadership, IDAN has transitioned from a regulatory body to a proactive catalyst for economic transformation. He has spearheaded numerous high-level investment summits, successfully bridging the gap between global venture capitalists and Nagaland's burgeoning startup ecosystem. His vision for 'Ease of Doing Business' has led to the conceptualization of Nagaland's first dedicated IT and Tech parks, aimed at reversing brain drain and creating high-value employment locally. The authority now serves as a one-stop-shop for international firms looking to participate in India's 'Act East' policy. He has successfully negotiated trade corridors with Southeast Asian partners, significantly increasing the export of Naga organic products and handicrafts.",
    icon: "TrendingUp"
  },
  {
    id: "ne-olympics-2022",
    title: "Organized 2022 North East Olympic Games",
    organization: "Host & Principal Organizer",
    description: "Delivered the most successful regional games in history, featuring over 3,000 athletes.",
    longDescription: "The 2nd North East Olympic Games in 2022 marked a watershed moment for regional sports diplomacy. Abu Metha, as the principal organizer, oversaw the construction and renovation of state-of-the-art facilities in record time. The event hosted over 3,000 athletes from all eight northeastern states across 18 disciplines. Beyond the competition, the games served as a powerful tool for regional unity and cultural exchange. The meticulous planning involved advanced logistical frameworks, live digital streaming for a global audience, and a focus on 'Zero Waste' sustainability, setting a new benchmark for sporting events in India. This achievement proved that the Northeast is capable of hosting international-standard events with world-class hospitality and efficiency.",
    icon: "Shield"
  },
  {
    id: "adelaide-fringe",
    title: "Adelaide Fringe Festival",
    organization: "Cultural Exchange Lead",
    description: "Led the first major Naga cultural delegation to Australia's premier arts festival.",
    longDescription: "Recognizing that cultural heritage is Nagaland's most potent soft power, Abu Metha led a historic delegation to the Adelaide Fringe Festival in Australia. This initiative was the first of its kind, showcasing the intricate textiles, music, and oral traditions of the Naga tribes to an international audience. The project facilitated high-level dialogues between Australian arts councils and Naga cultural practitioners, paving the way for sustained artist-in-residence programs and international trade in Naga handicrafts. It wasn't just a performance; it was a masterclass in cultural diplomacy and economic branding of the state. The success of this tour led to the 'Naga World Tour' initiative, which aims to take Naga culture to major world capitals over the next five years.",
    icon: "Globe"
  },
  {
    id: "nsl-founder",
    title: "Founder, Nagaland Super League",
    organization: "Sports Innovation",
    description: "Established the state's premier football league to scout and professionalize local talent.",
    longDescription: "The Nagaland Super League (NSL) was born from Abu Metha's desire to professionalize the immense footballing talent inherent in the Naga youth. By creating a franchise-based model, he introduced corporate professionalism into local sports management. The league provides a consistent platform for young players to be scouted by national scouts and ISL clubs. More importantly, it has created a secondary economy involving sports physiotherapy, media broadcasting, and event management, proving that sports can be a sustainable career path for the youth of Nagaland. The NSL has already produced players who are now representing major Indian clubs, fulfilling the league's primary mandate of talent export and local economic empowerment.",
    icon: "Award"
  },
  {
    id: "paris-2024",
    title: "Paris 2024 Olympics",
    organization: "Official Indian Delegate",
    description: "Represented the nation's sporting vision at the 33rd Olympic Games in France.",
    longDescription: "As an official delegate to the Paris 2024 Olympic Games, Abu Metha played a key role in studying international best practices in sports infrastructure and spectator engagement. His mission involved bilateral meetings with various international sports federations to explore collaborative training programs for Indian athletes. The insights gained from the Paris 33rd Olympiad are currently being integrated into Nagaland's long-term 'Sports Vision 2040', which aims to produce Olympic-level talent from the hills of the Northeast through specialized high-performance centers. His interactions in Paris have already resulted in several foreign coaches visiting Nagaland to conduct scouting camps and technical clinics for local sports teachers.",
    icon: "Globe"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "leadership-2023",
    title: "Outstanding Leadership Award",
    organization: "Regional Development Council",
    description: "Recognized for contributions to the socio-economic development of the Naga people.",
    icon: "Award",
    year: "2023",
    category: "Social"
  },
  {
    id: "sports-outreach-2022",
    title: "Global Sports Outreach",
    organization: "International Sports Forum",
    description: "Facilitated Nagaland's first major international athletic meet hosting.",
    icon: "Trophy",
    year: "2022",
    category: "Sports"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: "1",
    title: "Nagaland hosts first-ever South Asian Cross Country Championships",
    date: "March 15, 2024",
    summary: "Under Abu Metha's guidance, Nagaland successfully hosted a landmark international sporting event.",
    content: "The successful hosting of the South Asian Cross Country Championships (SACCC) in Kohima stands as a testament to Nagaland's growing stature in the international sporting arena. This event, which saw the participation of top-tier athletes from across South Asia, was meticulously planned under the personal supervision of Abu Metha. The initiative was not merely about sport; it was about demonstrating Nagaland's logistical capability to host high-stakes international gatherings. The championships received praise from World Athletics observers for its challenging course and flawless execution. This milestone has paved the way for Nagaland to become a hub for high-altitude training and international cross-country events in the coming decade, creating a legacy of sports excellence and tourism growth. The event also spurred local infrastructure upgrades that will serve the community for years to come.",
    image: "/photo2.jpg.jpeg"
  },
  {
    id: "2",
    title: "IDAN signs major deal for Tech Park development",
    date: "February 10, 2024",
    summary: "Abu Metha chairs the meeting that paves the way for a digital revolution in Kohima.",
    content: "A major step toward the realization of 'Digital Nagaland' was taken as IDAN, chaired by Abu Metha, signed a landmark memorandum for the development of the state's first dedicated Information Technology and Innovation Park. This project is designed to be a state-of-the-art campus that provides plug-and-play facilities for global tech companies and local startups alike. During the signing ceremony, Metha emphasized that the park is the cornerstone of a strategy to reverse brain drain by providing high-value jobs within the state. The tech park will feature high-speed fiber connectivity, stable green energy power grids, and a dedicated startup incubator. This strategic update signifies a shift toward a knowledge-based economy, positioning Nagaland as a tech-forward state ready to participate in the global digital marketplace. Phase 1 is expected to be operational by the end of the next fiscal year.",
    image: "/photo9.jpg.jpeg"
  },
  {
    id: "3",
    title: "NDPP expands youth wing with new digital initiatives",
    date: "January 25, 2024",
    summary: "As Secretary General, Metha emphasizes the role of technology in political engagement.",
    content: "The Nationalist Democratic Progressive Party (NDPP) has launched a comprehensive digital transformation strategy for its youth wing, an initiative led by Secretary General Abu Metha. The goal is to modernize political engagement and ensure that the voices of the youth are directly integrated into the party's policy-making process. The initiative includes the launch of a mobile application for grassroots feedback, digital town halls, and a transparency dashboard for party activities. Metha stated that in a modern democracy, digital literacy is a prerequisite for effective political leadership. By equipping the youth wing with these tools, the party aims to foster a new generation of leaders who are tech-savvy, informed, and deeply connected to their constituencies. This update reflects a broader movement toward inclusive and technologically integrated governance within the political landscape of Nagaland, setting a new standard for political organizations in the Northeast.",
    image: "/photo11.jpg.jpeg"
  },
  {
    id: "4",
    title: "Nagaland strengthens its sports and youth development narrative",
    date: "July 23, 2024",
    summary: "The state's sporting journey continues to gain visibility through national and international representation.",
    content: "Nagaland's sports development story has increasingly been connected with wider national platforms, Northeast representation and the creation of new pathways for young athletes. This update highlights the importance of building institutions that can identify, train and expose talent from the region. The long-term objective is to make sports not only a matter of medals, but also discipline, confidence, tourism, infrastructure and youth employment. Abu Metha's public sports administration roles continue to be presented as part of a wider effort to place Nagaland within India's growing sports ecosystem.",
    image: "/photo6.jpg.jpeg"

  }
];

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Biography', path: '/about' },
  { name: 'Positions', path: '/positions' },
  { name: 'Vision', path: '/vision' },
  { name: 'News', path: '/news' }
];
