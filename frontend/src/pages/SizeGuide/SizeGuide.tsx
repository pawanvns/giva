import styles from './SizeGuide.module.css';

export function SizeGuide() {
  return (
    <main className={styles.sizeGuide}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Size Guide</h1>
          <p className={styles.subtitle}>
            Find your perfect fit with our comprehensive size guide for rings, bracelets, and necklaces.
          </p>
        </div>

        <div className={styles.content}>
          {/* Ring Sizes */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Ring Size Guide</h2>
            <div className={styles.card}>
              <div className={styles.methods}>
                <div className={styles.method}>
                  <h3 className={styles.methodTitle}>Method 1: Measure Existing Ring</h3>
                  <ol className={styles.orderedList}>
                    <li>Take a ring that fits you well</li>
                    <li>Place it on a ruler and measure the inside diameter in millimeters</li>
                    <li>Match the measurement to our size chart below</li>
                  </ol>
                </div>
                <div className={styles.method}>
                  <h3 className={styles.methodTitle}>Method 2: Measure Your Finger</h3>
                  <ol className={styles.orderedList}>
                    <li>Wrap a piece of string or paper around your finger</li>
                    <li>Mark where it overlaps</li>
                    <li>Measure the length in millimeters</li>
                    <li>Use our conversion chart to find your size</li>
                  </ol>
                </div>
              </div>

              <div className={styles.sizeTable}>
                <h3 className={styles.tableTitle}>Ring Size Chart (India)</h3>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Diameter (mm)</th>
                      <th>Circumference (mm)</th>
                      <th>US Size</th>
                      <th>UK Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>5</td>
                      <td>15.7</td>
                      <td>49.3</td>
                      <td>5</td>
                      <td>J</td>
                    </tr>
                    <tr>
                      <td>6</td>
                      <td>16.5</td>
                      <td>51.8</td>
                      <td>6</td>
                      <td>L</td>
                    </tr>
                    <tr>
                      <td>7</td>
                      <td>17.3</td>
                      <td>54.4</td>
                      <td>7</td>
                      <td>N</td>
                    </tr>
                    <tr>
                      <td>8</td>
                      <td>18.1</td>
                      <td>56.8</td>
                      <td>8</td>
                      <td>P</td>
                    </tr>
                    <tr>
                      <td>9</td>
                      <td>18.9</td>
                      <td>59.4</td>
                      <td>9</td>
                      <td>R</td>
                    </tr>
                    <tr>
                      <td>10</td>
                      <td>19.8</td>
                      <td>62.2</td>
                      <td>10</td>
                      <td>T</td>
                    </tr>
                    <tr>
                      <td>11</td>
                      <td>20.6</td>
                      <td>64.7</td>
                      <td>11</td>
                      <td>V</td>
                    </tr>
                    <tr>
                      <td>12</td>
                      <td>21.4</td>
                      <td>67.2</td>
                      <td>12</td>
                      <td>X</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className={styles.tips}>
                <h3 className={styles.tipsTitle}>💡 Tips for Accurate Ring Sizing</h3>
                <ul className={styles.list}>
                  <li>Measure your finger at the end of the day when it's at its largest</li>
                  <li>Fingers can vary in size, so measure the specific finger you'll wear the ring on</li>
                  <li>Consider the width of the ring band - wider bands may need a slightly larger size</li>
                  <li>If between sizes, choose the larger one</li>
                  <li>Remember: fingers can swell in hot weather or after exercise</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Bracelet Sizes */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Bracelet Size Guide</h2>
            <div className={styles.card}>
              <div className={styles.measurementGuide}>
                <h3 className={styles.methodTitle}>How to Measure Your Wrist</h3>
                <ol className={styles.orderedList}>
                  <li>Wrap a flexible measuring tape around your wrist where you'd wear the bracelet</li>
                  <li>Make it snug but not tight</li>
                  <li>Note the measurement in centimeters or inches</li>
                  <li>Add 1-2 cm (0.5-1 inch) for a comfortable fit</li>
                </ol>
              </div>

              <div className={styles.sizeTable}>
                <h3 className={styles.tableTitle}>Bracelet Size Chart</h3>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Wrist Size (cm)</th>
                      <th>Bracelet Length (cm)</th>
                      <th>Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Small</td>
                      <td>14-15</td>
                      <td>16-17</td>
                      <td>Snug</td>
                    </tr>
                    <tr>
                      <td>Medium</td>
                      <td>15-16</td>
                      <td>17-18</td>
                      <td>Comfortable</td>
                    </tr>
                    <tr>
                      <td>Large</td>
                      <td>16-17</td>
                      <td>18-19</td>
                      <td>Comfortable</td>
                    </tr>
                    <tr>
                      <td>X-Large</td>
                      <td>17-18</td>
                      <td>19-20</td>
                      <td>Loose</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Necklace Sizes */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Necklace Length Guide</h2>
            <div className={styles.card}>
              <div className={styles.necklaceSizes}>
                <div className={styles.necklaceItem}>
                  <div className={styles.necklaceIcon}>📿</div>
                  <h3>Collar (14-16 inches)</h3>
                  <p>Sits tightly around the neck, perfect for chokers and statement pieces.</p>
                </div>
                <div className={styles.necklaceItem}>
                  <div className={styles.necklaceIcon}>💎</div>
                  <h3>Choker (16-18 inches)</h3>
                  <p>Fits closely around the base of the neck, a classic and versatile length.</p>
                </div>
                <div className={styles.necklaceItem}>
                  <div className={styles.necklaceIcon}>✨</div>
                  <h3>Princess (18-20 inches)</h3>
                  <p>The most popular length, sits just below the collarbone.</p>
                </div>
                <div className={styles.necklaceItem}>
                  <div className={styles.necklaceIcon}>🌟</div>
                  <h3>Matinee (20-24 inches)</h3>
                  <p>Falls between the collarbone and bust, great for layering.</p>
                </div>
                <div className={styles.necklaceItem}>
                  <div className={styles.necklaceIcon}>💫</div>
                  <h3>Opera (24-30 inches)</h3>
                  <p>Elegant length that falls on the bust, can be doubled for a layered look.</p>
                </div>
                <div className={styles.necklaceItem}>
                  <div className={styles.necklaceIcon}>🎀</div>
                  <h3>Rope (30+ inches)</h3>
                  <p>Long and dramatic, can be worn long or wrapped multiple times.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Earring Sizes */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Earring Size Guide</h2>
            <div className={styles.card}>
              <div className={styles.earringSizes}>
                <div className={styles.earringItem}>
                  <h3>Stud Earrings</h3>
                  <p>Small: 3-5mm | Medium: 6-8mm | Large: 9-12mm</p>
                  <p className={styles.description}>
                    Perfect for everyday wear. Size depends on personal preference and face shape.
                  </p>
                </div>
                <div className={styles.earringItem}>
                  <h3>Hoop Earrings</h3>
                  <p>Small: 20-30mm | Medium: 30-40mm | Large: 40-50mm</p>
                  <p className={styles.description}>
                    Diameter measured across the hoop. Choose based on your earlobe size and style preference.
                  </p>
                </div>
                <div className={styles.earringItem}>
                  <h3>Drop Earrings</h3>
                  <p>Short: 15-25mm | Medium: 25-40mm | Long: 40-60mm</p>
                  <p className={styles.description}>
                    Length measured from the ear. Consider your neck length and hairstyle.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.cta}>
            <h2>Still Unsure About Your Size?</h2>
            <p>Our customer service team is here to help you find the perfect fit.</p>
            <div className={styles.ctaButtons}>
              <a href="/contact" className={styles.ctaButton}>
                Contact Us
              </a>
              <a href="tel:+911234567890" className={styles.ctaButtonSecondary}>
                Call Us: +91 123 456 7890
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

