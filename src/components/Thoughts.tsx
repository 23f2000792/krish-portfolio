import React from 'react';
import { Reveal } from './Reveal';
import { thoughts } from '../data';

export const Thoughts: React.FC = () => {
  const research = thoughts.find((t) => t.id === 'thought-02');
  const memoir = thoughts.find((t) => t.id === 'thought-01');

  return (
    <section id="thoughts" className="thoughts-section">
      <div className="thoughts-inner">
        <Reveal>
          <span className="thoughts-kicker"><i>04</i> / NOTES, RESEARCH & WRITING</span>
        </Reveal>
        <div className="thoughts-heading">
          <Reveal delayMs={50}>
            <h3>Work has a story.<br /><em>Here is some of mine.</em></h3>
          </Reveal>
          <Reveal delayMs={100}>
            <p>Occasional write-ups on what I build, what I learn, and the people and experiences that stay with me after the work is done.</p>
          </Reveal>
        </div>

        {research && (
          <Reveal delayMs={130}>
            <article className="thought-feature">
              <div className="thought-feature-top">
                <span>RESEARCH NOTE <b>01</b></span>
                <span>30 MIN READ · MODEL EVALUATION</span>
              </div>
              <div className="thought-feature-body">
                <div className="thought-feature-copy">
                  <span className="thought-topic">NLP / TEXT CLASSIFICATION</span>
                  <h3>{research.title}</h3>
                  <p>Can a model tell human writing apart from AI-generated text without relying on a single tell? This write-up walks through the dataset, BERT fine-tuning, linguistic features and evaluation choices behind the experiment.</p>
                  <div className="thought-metrics">
                    <div><strong>0.948</strong><span>F1 SCORE</span></div>
                    <div><strong>94.1%</strong><span>PRECISION</span></div>
                    <div><strong>95.2%</strong><span>RECALL</span></div>
                  </div>
                  <a className="thought-read-link" href="/articles/from-concept-to-accuracy.pdf" target="_blank" rel="noreferrer">READ THE PROJECT NOTE <b>↗</b></a>
                </div>
                <aside className="thought-feature-art" aria-label="Model evaluation summary">
                  <div className="thought-art-heading"><span>MODEL PERFORMANCE</span><span>01 / 03</span></div>
                  <div className="thought-score-row">
                    <span className="thought-score-label">F1</span>
                    <strong>0.948</strong>
                    <span className="thought-score-context">reported<br />score</span>
                  </div>
                  <div className="thought-score-bars">
                    <div><span>Precision</span><b>94.1%</b><i><em style={{width:'94.1%'}} /></i></div>
                    <div><span>Recall</span><b>95.2%</b><i><em style={{width:'95.2%'}} /></i></div>
                    <div><span>F1 score</span><b>94.8%</b><i><em style={{width:'94.8%'}} /></i></div>
                  </div>
                  <span className="thought-art-caption">FROM CONCEPT TO ACCURACY</span>
                </aside>
              </div>
              <p className="thought-source-note">Based on the ML Challenge 2.0 project report. The reported evaluation used an 80/20 split and BERT, with sentence-length analysis and part-of-speech patterns explored alongside contextual embeddings.</p>
            </article>
          </Reveal>
        )}

        {memoir && (
          <Reveal delayMs={180}>
            <a className="thought-memoir" href="#books">
              <div className="thought-memoir-number">02</div>
              <div className="thought-memoir-copy">
                <span>PERSONAL WRITING · COLLEGE & LEADERSHIP</span>
                <h3>{memoir.title}</h3>
                <p>{memoir.excerpt}</p>
              </div>
              <span className="thought-memoir-link">EXPLORE THE BOOK <b>↗</b></span>
            </a>
          </Reveal>
        )}
        <div className="thoughts-endnote"><span>NOT EVERYTHING WORTH BUILDING IS SOFTWARE.</span><span>FIELD NOTES / KG</span></div>
      </div>
    </section>
  );
};

export default Thoughts;
