import styles from './CareInstructions.module.css';

export function CareInstructions() {
  return (
    <main className={styles.careInstructions}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Care Instructions</h1>
          <p className={styles.subtitle}>
            Keep your jewelry looking beautiful for years to come with our expert care tips.
          </p>
        </div>

        <div className={styles.content}>
          {/* General Care */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>General Care Tips</h2>
            <div className={styles.card}>
              <div className={styles.tipsGrid}>
                <div className={styles.tipCard}>
                  <div className={styles.tipIcon}>🧼</div>
                  <h3>Regular Cleaning</h3>
                  <p>
                    Clean your jewelry regularly with a soft, lint-free cloth to remove 
                    oils, dirt, and fingerprints.
                  </p>
                </div>
                <div className={styles.tipCard}>
                  <div className={styles.tipIcon}>📦</div>
                  <h3>Proper Storage</h3>
                  <p>
                    Store each piece separately in a soft pouch or jewelry box to prevent 
                    scratches and tangling.
                  </p>
                </div>
                <div className={styles.tipCard}>
                  <div className={styles.tipIcon}>🚫</div>
                  <h3>Avoid Chemicals</h3>
                  <p>
                    Remove jewelry before swimming, showering, or using cleaning products, 
                    perfumes, or lotions.
                  </p>
                </div>
                <div className={styles.tipCard}>
                  <div className={styles.tipIcon}>💪</div>
                  <h3>Last On, First Off</h3>
                  <p>
                    Put jewelry on last when getting ready and remove it first to avoid 
                    damage from cosmetics and clothing.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Silver Care */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Silver Jewelry Care</h2>
            <div className={styles.card}>
              <div className={styles.materialSection}>
                <h3 className={styles.materialTitle}>Sterling Silver (925)</h3>
                <ul className={styles.list}>
                  <li>
                    <strong>Cleaning:</strong> Use a silver polishing cloth or mild soap 
                    with warm water. Gently rub with a soft toothbrush if needed.
                  </li>
                  <li>
                    <strong>Tarnish Prevention:</strong> Store in an airtight container 
                    with anti-tarnish strips or silica gel packets.
                  </li>
                  <li>
                    <strong>What to Avoid:</strong> Harsh chemicals, bleach, ammonia, 
                    and abrasive cleaners.
                  </li>
                  <li>
                    <strong>Professional Cleaning:</strong> Have your silver jewelry 
                    professionally cleaned once a year for best results.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Gold Care */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Gold Jewelry Care</h2>
            <div className={styles.card}>
              <div className={styles.materialSection}>
                <h3 className={styles.materialTitle}>Gold (14K, 18K, 22K)</h3>
                <ul className={styles.list}>
                  <li>
                    <strong>Cleaning:</strong> Soak in warm, soapy water for 10-15 minutes, 
                    then gently brush with a soft toothbrush. Rinse and pat dry.
                  </li>
                  <li>
                    <strong>Maintenance:</strong> Gold is durable but can scratch. Store 
                    separately from other jewelry.
                  </li>
                  <li>
                    <strong>What to Avoid:</strong> Chlorine, harsh detergents, and 
                    ultrasonic cleaners (unless specified safe).
                  </li>
                  <li>
                    <strong>Plated Gold:</strong> Be extra gentle with gold-plated items 
                    as the plating can wear off over time.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Gemstone Care */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Gemstone Care</h2>
            <div className={styles.card}>
              <div className={styles.gemstoneGrid}>
                <div className={styles.gemstoneItem}>
                  <h3>Diamonds 💎</h3>
                  <p>
                    Clean with warm soapy water and a soft brush. Avoid harsh chemicals. 
                    Diamonds can scratch other jewelry, so store separately.
                  </p>
                </div>
                <div className={styles.gemstoneItem}>
                  <h3>Pearls 🦪</h3>
                  <p>
                    Wipe with a soft, damp cloth after wearing. Never use chemicals or 
                    ultrasonic cleaners. Store in a soft pouch away from other jewelry.
                  </p>
                </div>
                <div className={styles.gemstoneItem}>
                  <h3>Opals 🎨</h3>
                  <p>
                    Clean gently with a soft, damp cloth. Avoid extreme temperatures and 
                    sudden temperature changes. Store with a damp cotton ball.
                  </p>
                </div>
                <div className={styles.gemstoneItem}>
                  <h3>Emeralds 💚</h3>
                  <p>
                    Clean with warm, soapy water and a soft brush. Avoid ultrasonic cleaners 
                    and steam. Emeralds are softer, so handle with care.
                  </p>
                </div>
                <div className={styles.gemstoneItem}>
                  <h3>Rubies & Sapphires 🔴</h3>
                  <p>
                    Clean with warm soapy water. These stones are durable but can be damaged 
                    by harsh chemicals. Professional cleaning recommended annually.
                  </p>
                </div>
                <div className={styles.gemstoneItem}>
                  <h3>Amethyst, Citrine, Quartz 💜</h3>
                  <p>
                    Clean with warm, soapy water. Avoid prolonged exposure to sunlight as 
                    it can fade the color. Store away from direct light.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Daily Maintenance */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Daily Maintenance Checklist</h2>
            <div className={styles.card}>
              <div className={styles.checklist}>
                <div className={styles.checklistItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>Remove jewelry before sleeping</span>
                </div>
                <div className={styles.checklistItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>Take off before exercising or doing manual work</span>
                </div>
                <div className={styles.checklistItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>Remove before swimming or bathing</span>
                </div>
                <div className={styles.checklistItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>Clean with a soft cloth after each wear</span>
                </div>
                <div className={styles.checklistItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>Store in a clean, dry place</span>
                </div>
                <div className={styles.checklistItem}>
                  <span className={styles.checkmark}>✓</span>
                  <span>Inspect regularly for loose stones or damage</span>
                </div>
              </div>
            </div>
          </section>

          {/* Cleaning Solutions */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>DIY Cleaning Solutions</h2>
            <div className={styles.card}>
              <div className={styles.solutionGrid}>
                <div className={styles.solutionItem}>
                  <h3>Mild Soap Solution</h3>
                  <p>
                    Mix a few drops of mild dish soap with warm water. Soak jewelry for 
                    10-15 minutes, then gently brush and rinse.
                  </p>
                  <p className={styles.suitable}>Suitable for: Most metals and gemstones</p>
                </div>
                <div className={styles.solutionItem}>
                  <h3>Baking Soda Paste</h3>
                  <p>
                    Mix baking soda with water to form a paste. Gently rub on tarnished 
                    silver, then rinse and dry thoroughly.
                  </p>
                  <p className={styles.suitable}>Suitable for: Silver only</p>
                </div>
                <div className={styles.solutionItem}>
                  <h3>Ammonia Solution</h3>
                  <p>
                    Mix 1 part ammonia with 6 parts water. Soak for a few minutes, then 
                    rinse. Use only for diamonds and hard gemstones.
                  </p>
                  <p className={styles.suitable}>Suitable for: Diamonds, rubies, sapphires</p>
                </div>
              </div>
              <div className={styles.warning}>
                <strong>⚠️ Warning:</strong> Never use harsh chemicals, bleach, or 
                abrasive cleaners. When in doubt, consult a professional jeweler.
              </div>
            </div>
          </section>

          {/* Professional Care */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Professional Care</h2>
            <div className={styles.card}>
              <p>
                For valuable or delicate pieces, we recommend professional cleaning and 
                inspection at least once a year. Our certified jewelers can:
              </p>
              <ul className={styles.list}>
                <li>Deep clean your jewelry using professional-grade equipment</li>
                <li>Inspect settings and prongs for wear or damage</li>
                <li>Re-polish and restore the original shine</li>
                <li>Check for loose stones and secure them</li>
                <li>Provide expert advice on care and maintenance</li>
              </ul>
              <div className={styles.cta}>
                <a href="/contact" className={styles.ctaButton}>
                  Schedule Professional Cleaning
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

