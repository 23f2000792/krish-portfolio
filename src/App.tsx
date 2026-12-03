/* Build prompt:
 * Portfolio for Krish Gupta - AI & Data Science student (BS Data Science, IIT Madras;
 * Major in AI, IIT Ropar). 20+ projects, 5000+ community impact, 30+ events led, 2 research works.
 *
 * CONCEPT - editorial kinetic typography (dark/cinematic foundation) blended with a
 * structured product-studio layer: an infinite marquee tagline strip, a capability/tag strip,
 * project cards, and a "Thoughts" writing section, inspired by clean grid-based Framer-style
 * portfolios. No 3D, no literal metaphors. Near-black background, warm off-white type, a
 * single acid-green accent for labels, underlines and hover states. One display sans (system
 * Helvetica Neue stack) carries every headline at a huge scale; a monospace carries section
 * labels, tags and stats; a plain system sans carries body copy.
 *
 * MOTION: a custom two-part cursor (small dot + lagging ring, enlarging over
 * data-magnetic="true" elements). Section content reveals on scroll via a clip-path/
 * translateY wipe (the Reveal component), never a generic fade. A fixed nav bar gains a
 * blurred dark background once the page scrolls. An infinite horizontal marquee (duplicated
 * text translating -50% in a seamless loop) carries the tagline strip under the hero.
 *
 * SECTIONS: Hero (oversized name, one-line role, four stat readouts) → Tagline marquee strip →
 * Capability strip (four capability groups with pill tags) → About & Education (pull-quote
 * headline, IIT Madras + IIT Ropar) → Projects (card grid, "Featured work" + "View all work"
 * link, cards expand in place on click) → Skills & Stack (four typographic word columns by
 * category) → Thoughts (dated writing list, title + excerpt) → Leadership & Community (big stat
 * callouts with notes) → Contact (one huge line, email as the call to action, LinkedIn link,
 * location).
 *
 * Contact: email krishgupta200510@gmail.com, LinkedIn https://www.linkedin.com/in/krish-gupta-11612327a/,
 * location Punjab, India.
 *
 * Also includes a Credentials section: 18 real hackathon, technical workshop, leadership and
 * competition credentials, filterable by category, cards linking to verification URLs where
 * available.
 */
import React, { useEffect, useState } from 'react';
import { colors, fonts } from './theme';
import { CustomCursor } from './components/CustomCursor';
import { GrainOverlay } from './components/GrainOverlay';
import { ScrollProgress } from './components/ScrollProgress';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { TaglineStrip } from './components/TaglineStrip';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Thoughts } from './components/Thoughts';
import { Books } from './components/Books';
import { Credentials } from './components/Credentials';
import { Leadership } from './components/Leadership';
import { Contact } from './components/Contact';

export const App = () => {
    const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
        try {
            return localStorage.getItem('krish-portfolio-theme') === 'light' ? 'light' : 'dark';
        } catch {
            return 'dark';
        }
    });

    useEffect(() => {
        document.documentElement.dataset.theme = themeMode;
        try {
            localStorage.setItem('krish-portfolio-theme', themeMode);
        } catch {
            // Theme still works for this session if storage is unavailable.
        }
    }, [themeMode]);

    return (
        <div
            data-theme={themeMode}
            style={{
                position: 'relative',
                backgroundColor: colors.bg,
                color: colors.text,
                fontFamily: fonts.sans,
                minHeight: '100vh',
                cursor: 'none',
            }}
        >
            <GrainOverlay />
            <CustomCursor />
            <ScrollProgress />
            <Nav themeMode={themeMode} onToggleTheme={() => setThemeMode((mode) => mode === 'dark' ? 'light' : 'dark')} />
            <main>
                <Hero />
                <TaglineStrip />
                <About />
                <Projects />
                <Skills />
                <Thoughts />
                <Books />
                <Credentials />
                <Leadership />
                <Contact />
            </main>
        </div>
    );
};

export default App;
