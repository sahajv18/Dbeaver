import './style.css';

/* ==========================================
   DBeaver Universal Database Engine & Templates Store
   ========================================== */

const dbTemplates = {
  postgres: [
    {
      id: 'weekly_aggregates',
      name: 'Subscription Tier Aggregates (weekly_aggregates.sql)',
      fileName: 'weekly_aggregates.sql',
      code: `SELECT 
  u.subscription_tier AS tier,
  COUNT(u.id) AS active_users,
  ROUND(AVG(p.amount), 2) AS avg_revenue_usd
FROM users u
LEFT JOIN payments p ON u.id = p.user_id
WHERE u.status = 'active'
GROUP BY tier;`,
      headers: ['tier', 'active_users', 'avg_revenue_usd'],
      rows: [
        ['enterprise', '1,204', '$499.00'],
        ['pro', '5,840', '$49.00'],
        ['community', '128,503', '$0.00']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">Hash Aggregate</div>
            <div class="node-details">Cost: 124.50..128.25 | Rows: 3 | Width: 48</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node branch">
              <div class="node-title">Hash Left Join</div>
              <div class="node-details">Cost: 35.80..118.05 | Rows: 135,547</div>
            </div>
          </div>
          <div class="explain-connectors-branch">
            <span>├──</span>
            <span>└──</span>
          </div>
          <div class="explain-children">
            <div class="explain-node leaf">
              <div class="node-title">Seq Scan on users u</div>
              <div class="node-details">Filter: (status = 'active')</div>
            </div>
            <div class="explain-node leaf">
              <div class="node-title">Hash Scan on payments p</div>
              <div class="node-details">Buckets: 1024 | Rows: 15,200</div>
            </div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadow" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerPg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#4F46E5"/>
              <stop offset="100%" stop-color="#312E81"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadow)">
            <rect x="20" y="20" width="165" height="150" rx="8" class="er-table-box" />
            <rect x="20" y="20" width="165" height="28" rx="8" fill="url(#headerPg)" />
            <text x="35" y="38" class="er-table-title" fill="#FFF">users</text>
            <text x="35" y="68" class="er-field-text er-pk">🔑 id</text>
            <rect x="125" y="58" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="133" y="68" class="er-type-badge" fill="var(--accent-cyan)">INT4</text>
            <text x="35" y="88" class="er-field-text">⚙️ email</text>
            <rect x="125" y="78" width="45" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="131" y="88" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR</text>
            <text x="35" y="108" class="er-field-text">⚙️ status</text>
            <rect x="125" y="98" width="45" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="131" y="108" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR</text>
            <text x="35" y="128" class="er-field-text">⚙️ sub_tier</text>
            <rect x="125" y="118" width="45" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="131" y="128" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR</text>
            <text x="35" y="148" class="er-field-text">⚙️ created_at</text>
            <rect x="125" y="138" width="45" height="14" rx="3" fill="rgba(139,92,246,0.15)" />
            <text x="133" y="148" class="er-type-badge" fill="var(--accent-purple)">DATE</text>
          </g>
          <g filter="url(#erShadow)">
            <rect x="315" y="20" width="165" height="130" rx="8" class="er-table-box" />
            <rect x="315" y="20" width="165" height="28" rx="8" fill="url(#headerPg)" />
            <text x="330" y="38" class="er-table-title" fill="#FFF">payments</text>
            <text x="330" y="68" class="er-field-text er-pk">🔑 id</text>
            <rect x="420" y="58" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="428" y="68" class="er-type-badge" fill="var(--accent-cyan)">INT8</text>
            <text x="330" y="88" class="er-field-text">🔗 user_id</text>
            <rect x="420" y="78" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="428" y="88" class="er-type-badge" fill="var(--accent-cyan)">INT4</text>
            <text x="330" y="108" class="er-field-text">⚙️ amount</text>
            <rect x="420" y="98" width="45" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="426" y="108" class="er-type-badge" fill="var(--accent-green)">NUMERIC</text>
            <text x="330" y="128" class="er-field-text">⚙️ timestamp</text>
            <rect x="420" y="118" width="45" height="14" rx="3" fill="rgba(139,92,246,0.15)" />
            <text x="428" y="128" class="er-type-badge" fill="var(--accent-purple)">DATE</text>
          </g>
          <path d="M 185 68 C 250 68, 250 88, 315 88" class="er-relation-line" stroke-width="2.5" />
          <circle cx="189" cy="68" r="4" fill="var(--accent-primary)" />
          <path d="M305 84 L315 88 L305 92 Z" class="er-relation-connector" stroke-width="2" />
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pgColGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent-purple)"/>
              <stop offset="100%" stop-color="var(--accent-primary)"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">Active Users by Subscription Tier</text>
          <line x1="50" y1="150" x2="450" y2="150" class="chart-axis-line" />
          <line x1="50" y1="100" x2="450" y2="100" class="chart-grid-line" />
          <line x1="50" y1="50" x2="450" y2="50" class="chart-grid-line" />
          <text x="25" y="153" class="chart-text">0</text>
          <text x="20" y="103" class="chart-text">50k</text>
          <text x="17" y="53" class="chart-text">100k</text>
          <rect x="90" y="142" width="60" height="8" rx="4" fill="url(#pgColGrad)" class="chart-bar-glow" />
          <text x="105" y="130" class="chart-text-value">1,204</text>
          <text x="96" y="170" class="chart-text">Enterprise</text>
          <rect x="220" y="125" width="60" height="25" rx="4" fill="url(#pgColGrad)" class="chart-bar-glow" style="animation-delay: 0.1s;" />
          <text x="235" y="113" class="chart-text-value">5,840</text>
          <text x="238" y="170" class="chart-text">Pro</text>
          <rect x="350" y="55" width="60" height="95" rx="4" fill="url(#pgColGrad)" class="chart-bar-glow" style="animation-delay: 0.2s;" />
          <text x="358" y="43" class="chart-text-value">128,503</text>
          <text x="353" y="170" class="chart-text">Community</text>
        </svg>
      `
    },
    {
      id: 'pg_retention',
      name: 'User Churn & Retention Analysis (retention_cohorts.sql)',
      fileName: 'retention_cohorts.sql',
      code: `SELECT 
  DATE_TRUNC('month', created_at) AS cohort_month,
  COUNT(id) AS total_signups,
  ROUND(SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) * 100.0 / COUNT(id), 1) AS retention_rate_pct
FROM users
GROUP BY 1
ORDER BY 1 DESC
LIMIT 4;`,
      headers: ['cohort_month', 'total_signups', 'retention_rate_pct'],
      rows: [
        ['2026-08-01', '14,280', '92.4%'],
        ['2026-07-01', '12,940', '88.1%'],
        ['2026-06-01', '11,450', '85.6%'],
        ['2026-05-01', '10,210', '82.3%']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">GroupAggregate</div>
            <div class="node-details">Cost: 89.20..94.10 | Rows: 4 | Group: DATE_TRUNC('month', created_at)</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node branch">
              <div class="node-title">Sort (Key: 1 DESC)</div>
              <div class="node-details">Cost: 75.10..78.40 | Sort Method: quicksort</div>
            </div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node leaf">
              <div class="node-title">Seq Scan on users</div>
              <div class="node-details">Filter: (created_at >= '2026-05-01') | Rows: 48,880</div>
            </div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowPg2" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerPg2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#4F46E5"/>
              <stop offset="100%" stop-color="#312E81"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowPg2)">
            <rect x="50" y="20" width="180" height="160" rx="8" class="er-table-box" />
            <rect x="50" y="20" width="180" height="28" rx="8" fill="url(#headerPg2)" />
            <text x="65" y="38" class="er-table-title" fill="#FFF">users (Cohort Model)</text>
            <text x="65" y="68" class="er-field-text er-pk">🔑 id</text>
            <rect x="165" y="58" width="50" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="173" y="68" class="er-type-badge" fill="var(--accent-cyan)">INT4</text>
            <text x="65" y="88" class="er-field-text">⚙️ status</text>
            <rect x="165" y="78" width="50" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="171" y="88" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR</text>
            <text x="65" y="108" class="er-field-text">⚙️ created_at</text>
            <rect x="165" y="98" width="50" height="14" rx="3" fill="rgba(139,92,246,0.15)" />
            <text x="173" y="108" class="er-type-badge" fill="var(--accent-purple)">DATE</text>
            <text x="65" y="128" class="er-field-text">⚙️ cohort_month</text>
            <rect x="165" y="118" width="50" height="14" rx="3" fill="rgba(139,92,246,0.15)" />
            <text x="173" y="128" class="er-type-badge" fill="var(--accent-purple)">DATE</text>
            <text x="65" y="148" class="er-field-text">⚙️ is_retained</text>
            <rect x="165" y="138" width="50" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="175" y="148" class="er-type-badge" fill="var(--accent-green)">BOOL</text>
          </g>
          <g filter="url(#erShadowPg2)">
            <rect x="290" y="40" width="160" height="110" rx="8" class="er-table-box" />
            <rect x="290" y="40" width="160" height="28" rx="8" fill="url(#headerPg2)" />
            <text x="305" y="58" class="er-table-title" fill="#FFF">cohort_summaries</text>
            <text x="305" y="88" class="er-field-text er-pk">🔑 cohort_id</text>
            <rect x="390" y="78" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="398" y="88" class="er-type-badge" fill="var(--accent-cyan)">INT4</text>
            <text x="305" y="108" class="er-field-text">⚙️ retention_pct</text>
            <rect x="390" y="98" width="45" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="394" y="108" class="er-type-badge" fill="var(--accent-green)">NUMERIC</text>
            <text x="305" y="128" class="er-field-text">⚙️ signups</text>
            <rect x="390" y="118" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="398" y="128" class="er-type-badge" fill="var(--accent-cyan)">INT4</text>
          </g>
          <path d="M 230 108 C 260 108, 260 88, 290 88" class="er-relation-line" stroke-width="2.5" />
          <circle cx="234" cy="108" r="4" fill="var(--accent-primary)" />
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pgGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent-green)"/>
              <stop offset="100%" stop-color="var(--accent-primary)"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">Cohort Retention Rate (%) by Signup Month</text>
          <line x1="50" y1="150" x2="450" y2="150" class="chart-axis-line" />
          <line x1="50" y1="100" x2="450" y2="100" class="chart-grid-line" />
          <line x1="50" y1="50" x2="450" y2="50" class="chart-grid-line" />
          <text x="20" y="153" class="chart-text">0%</text>
          <text x="15" y="103" class="chart-text">50%</text>
          <text x="12" y="53" class="chart-text">100%</text>
          <rect x="75" y="58" width="60" height="92" rx="4" fill="url(#pgGrad2)" class="chart-bar-glow" />
          <text x="88" y="48" class="chart-text-value">92.4%</text>
          <text x="82" y="170" class="chart-text">2026-08</text>
          <rect x="175" y="62" width="60" height="88" rx="4" fill="url(#pgGrad2)" class="chart-bar-glow" style="animation-delay: 0.1s;" />
          <text x="188" y="52" class="chart-text-value">88.1%</text>
          <text x="182" y="170" class="chart-text">2026-07</text>
          <rect x="275" y="65" width="60" height="85" rx="4" fill="url(#pgGrad2)" class="chart-bar-glow" style="animation-delay: 0.2s;" />
          <text x="288" y="55" class="chart-text-value">85.6%</text>
          <text x="282" y="170" class="chart-text">2026-06</text>
          <rect x="375" y="68" width="60" height="82" rx="4" fill="url(#pgGrad2)" class="chart-bar-glow" style="animation-delay: 0.3s;" />
          <text x="388" y="58" class="chart-text-value">82.3%</text>
          <text x="382" y="170" class="chart-text">2026-05</text>
        </svg>
      `
    }
  ],
  mysql: [
    {
      id: 'mysql_tables',
      name: 'Storage Size & Engine Diagnostics (mysql_tables.sql)',
      fileName: 'mysql_tables.sql',
      code: `SELECT 
  table_name, 
  table_rows, 
  data_length / 1024 AS size_kb 
FROM information_schema.tables 
WHERE table_schema = 'prod_db' 
LIMIT 3;`,
      headers: ['table_name', 'table_rows', 'size_kb'],
      rows: [
        ['users', '135,547', '24,576 KB'],
        ['payments', '15,200', '4,096 KB'],
        ['logs', '9,845,012', '1,048,576 KB']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">Limit (3 rows)</div>
            <div class="node-details">Cost: 0.00..0.15</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-node leaf">
            <div class="node-title">Table Scan on tables</div>
            <div class="node-details">Extra: Using where; Using temporary</div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowMy" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerMy" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#00758F"/>
              <stop offset="100%" stop-color="#004352"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowMy)">
            <rect x="130" y="30" width="240" height="130" rx="8" class="er-table-box" />
            <rect x="130" y="30" width="240" height="28" rx="8" fill="url(#headerMy)" />
            <text x="145" y="48" class="er-table-title" fill="#FFF">information_schema.tables</text>
            <text x="145" y="78" class="er-field-text er-pk">🔑 table_name</text>
            <rect x="295" y="68" width="60" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="303" y="78" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR(64)</text>
            <text x="145" y="98" class="er-field-text">⚙️ table_rows</text>
            <rect x="295" y="88" width="60" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="309" y="98" class="er-type-badge" fill="var(--accent-cyan)">BIGINT</text>
            <text x="145" y="118" class="er-field-text">⚙️ data_length</text>
            <rect x="295" y="108" width="60" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="309" y="118" class="er-type-badge" fill="var(--accent-cyan)">BIGINT</text>
            <text x="145" y="138" class="er-field-text">⚙️ index_length</text>
            <rect x="295" y="128" width="60" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="309" y="138" class="er-type-badge" fill="var(--accent-cyan)">BIGINT</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="myColGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--accent-cyan)"/>
              <stop offset="100%" stop-color="var(--accent-primary)"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">MySQL Database Tables Size (Data Length)</text>
          <line x1="90" y1="40" x2="90" y2="160" class="chart-axis-line" />
          <text x="20" y="63" class="chart-text">logs</text>
          <rect x="90" y="50" width="320" height="18" rx="4" fill="url(#myColGrad)" class="chart-bar-glow" />
          <text x="415" y="63" class="chart-text-value">1.04 GB</text>
          <text x="20" y="103" class="chart-text">users</text>
          <rect x="90" y="90" width="30" height="18" rx="4" fill="url(#myColGrad)" class="chart-bar-glow" style="animation-delay: 0.15s;" />
          <text x="125" y="103" class="chart-text-value">24 MB</text>
          <text x="20" y="143" class="chart-text">payments</text>
          <rect x="90" y="130" width="10" height="18" rx="4" fill="url(#myColGrad)" class="chart-bar-glow" style="animation-delay: 0.3s;" />
          <text x="105" y="143" class="chart-text-value">4 MB</text>
        </svg>
      `
    },
    {
      id: 'mysql_slow_query',
      name: 'Slow Query Log Optimizer (slow_query_stats.sql)',
      fileName: 'slow_query_stats.sql',
      code: `SELECT 
  digest_text AS query_pattern,
  count_star AS execution_count,
  ROUND(avg_timer_wait/1000000000, 3) AS avg_duration_ms
FROM performance_schema.events_statements_summary_by_digest
ORDER BY sum_timer_wait DESC
LIMIT 3;`,
      headers: ['query_pattern', 'execution_count', 'avg_duration_ms'],
      rows: [
        ['SELECT * FROM orders WHERE status = ?', '48,200', '124.5 ms'],
        ['UPDATE inventory SET qty = qty - 1', '12,410', '48.2 ms'],
        ['SELECT u.id, p.hash FROM users u', '89,100', '14.1 ms']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">Sort (sum_timer_wait DESC)</div>
            <div class="node-details">Cost: 4.50..5.10 | Limit: 3 rows</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node leaf">
              <div class="node-title">Table Scan on performance_schema.events_statements_summary</div>
              <div class="node-details">Rows Analyzed: 149,710 | Engine: Performance Schema</div>
            </div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowMy2" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerMy2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#00758F"/>
              <stop offset="100%" stop-color="#004352"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowMy2)">
            <rect x="110" y="25" width="280" height="145" rx="8" class="er-table-box" />
            <rect x="110" y="25" width="280" height="28" rx="8" fill="url(#headerMy2)" />
            <text x="125" y="43" class="er-table-title" fill="#FFF">events_statements_summary_by_digest</text>
            <text x="125" y="73" class="er-field-text er-pk">🔑 digest</text>
            <rect x="310" y="63" width="65" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="318" y="73" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR(64)</text>
            <text x="125" y="93" class="er-field-text">⚙️ digest_text</text>
            <rect x="310" y="83" width="65" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="323" y="93" class="er-type-badge" fill="var(--accent-yellow)">LONGTEXT</text>
            <text x="125" y="113" class="er-field-text">⚙️ count_star</text>
            <rect x="310" y="103" width="65" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="325" y="113" class="er-type-badge" fill="var(--accent-cyan)">BIGINT</text>
            <text x="125" y="133" class="er-field-text">⚙️ avg_timer_wait</text>
            <rect x="310" y="123" width="65" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="325" y="133" class="er-type-badge" fill="var(--accent-green)">BIGINT</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="myGrad2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#EF4444"/>
              <stop offset="100%" stop-color="var(--accent-yellow)"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">Slow Query Latency Profile (avg_duration_ms)</text>
          <line x1="90" y1="40" x2="90" y2="160" class="chart-axis-line" />
          <text x="15" y="63" class="chart-text">orders</text>
          <rect x="90" y="50" width="310" height="18" rx="4" fill="url(#myGrad2)" class="chart-bar-glow" />
          <text x="405" y="63" class="chart-text-value">124.5 ms</text>
          <text x="10" y="103" class="chart-text">inventory</text>
          <rect x="90" y="90" width="120" height="18" rx="4" fill="url(#myGrad2)" class="chart-bar-glow" style="animation-delay: 0.15s;" />
          <text x="215" y="103" class="chart-text-value">48.2 ms</text>
          <text x="15" y="143" class="chart-text">users</text>
          <rect x="90" y="130" width="40" height="18" rx="4" fill="url(#myGrad2)" class="chart-bar-glow" style="animation-delay: 0.3s;" />
          <text x="135" y="143" class="chart-text-value">14.1 ms</text>
        </svg>
      `
    }
  ],
  mongodb: [
    {
      id: 'events_aggregation',
      name: 'Campaign Clicks Aggregation (events_aggregation.js)',
      fileName: 'events_aggregation.js',
      code: `db.events.aggregate([
  { $match: { type: "click" } },
  { $group: { 
      _id: "$campaign_id", 
      clicks: { $sum: 1 } 
    } 
  },
  { $sort: { clicks: -1 } }
]);`,
      headers: ['_id (campaign_id)', 'clicks'],
      rows: [
        ['"summer_sale_2026"', '148,509'],
        ['"dev_newsletter_aug"', '42,301'],
        ['"product_hunt_launch"', '31,054']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">$GROUP Stage</div>
            <div class="node-details">Accumulators: [ clicks: { $sum: 1 } ]</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node branch">
              <div class="node-title">$MATCH Stage</div>
              <div class="node-details">Filter: { type: "click" }</div>
            </div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node leaf">
              <div class="node-title">IXSCAN (Index Scan)</div>
              <div class="node-details">Index Name: type_1 | Direction: forward</div>
            </div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowMg" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerMg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#13AA52"/>
              <stop offset="100%" stop-color="#0B5D2D"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowMg)">
            <rect x="130" y="20" width="240" height="170" rx="8" class="er-table-box" />
            <rect x="130" y="20" width="240" height="28" rx="8" fill="url(#headerMg)" />
            <text x="145" y="38" class="er-table-title" fill="#FFF">Collection: events</text>
            <text x="145" y="68" class="er-field-text er-pk">🔑 _id</text>
            <rect x="285" y="58" width="70" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="297" y="68" class="er-type-badge" fill="var(--accent-green)">ObjectId</text>
            <text x="145" y="88" class="er-field-text">⚙️ type</text>
            <rect x="285" y="78" width="70" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="303" y="88" class="er-type-badge" fill="var(--accent-yellow)">String</text>
            <text x="145" y="108" class="er-field-text">⚙️ campaign_id</text>
            <rect x="285" y="98" width="70" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="303" y="108" class="er-type-badge" fill="var(--accent-yellow)">String</text>
            <text x="145" y="128" class="er-field-text">⚙️ created_at</text>
            <rect x="285" y="118" width="70" height="14" rx="3" fill="rgba(139,92,246,0.15)" />
            <text x="305" y="128" class="er-type-badge" fill="var(--accent-purple)">Date</text>
            <text x="145" y="148" class="er-field-text">📂 metadata</text>
            <rect x="285" y="138" width="70" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="298" y="148" class="er-type-badge" fill="var(--accent-cyan)">Document</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="20" y="25" class="chart-text-title">MongoDB Campaign Clicks Line Chart</text>
          <line x1="50" y1="160" x2="450" y2="160" class="chart-axis-line" />
          <line x1="50" y1="110" x2="450" y2="110" class="chart-grid-line" />
          <line x1="50" y1="60" x2="450" y2="60" class="chart-grid-line" />
          <text x="25" y="163" class="chart-text">0</text>
          <text x="20" y="113" class="chart-text">75k</text>
          <text x="17" y="63" class="chart-text">150k</text>
          <path d="M 90 160 Q 180 60, 270 135 T 410 142" stroke="var(--accent-green)" stroke-width="3.5" stroke-linecap="round" fill="none" class="chart-line-glow" />
          <g class="chart-pulse-dot">
            <circle cx="180" cy="61" r="5" fill="#FFF" stroke="var(--accent-green)" stroke-width="2" />
            <text x="160" y="47" class="chart-text-value">148,509</text>
          </g>
          <circle cx="270" cy="135" r="4" fill="var(--accent-green)" />
          <text x="255" y="123" class="chart-text-value">42,301</text>
          <circle cx="410" cy="142" r="4" fill="var(--accent-green)" />
          <text x="390" y="130" class="chart-text-value">31,054</text>
          <text x="140" y="180" class="chart-text">summer_sale</text>
          <text x="240" y="180" class="chart-text">dev_newsletter</text>
          <text x="375" y="180" class="chart-text">product_hunt</text>
        </svg>
      `
    }
  ],
  redis: [
    {
      id: 'session_lookup',
      name: 'Session Token Hash Lookup (session_lookup.redis)',
      fileName: 'session_lookup.redis',
      code: `HGETALL session:token:8a9b2c`,
      headers: ['field (key)', 'value'],
      rows: [
        ['"user_id"', '"usr_99812"'],
        ['"created_at"', '"1784305820"'],
        ['"ip_address"', '"192.168.1.55"'],
        ['"device"', '"macOS - Chrome"']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">Hash Lookup (O(1))</div>
            <div class="node-details">Key: session:token:8a9b2c | Encoding: hashtable</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-node leaf">
            <div class="node-title">Redis RAM Page</div>
            <div class="node-details">Block: #18420 | Cache-Hit: TRUE</div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowRd" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerRd" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#D82C20"/>
              <stop offset="100%" stop-color="#7A1811"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowRd)">
            <rect x="40" y="30" width="190" height="130" rx="8" class="er-table-box" />
            <rect x="40" y="30" width="190" height="28" rx="8" fill="url(#headerRd)" />
            <text x="55" y="48" class="er-table-title" fill="#FFF">session:token:* (Hash)</text>
            <text x="55" y="78" class="er-field-text">⚙️ user_id</text>
            <rect x="175" y="68" width="45" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="183" y="78" class="er-type-badge" fill="var(--accent-yellow)">String</text>
            <text x="55" y="98" class="er-field-text">⚙️ created_at</text>
            <rect x="175" y="88" width="45" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="183" y="98" class="er-type-badge" fill="var(--accent-yellow)">String</text>
            <text x="55" y="118" class="er-field-text">⚙️ ip_address</text>
            <rect x="175" y="108" width="45" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="183" y="118" class="er-type-badge" fill="var(--accent-yellow)">String</text>
          </g>
          <g filter="url(#erShadowRd)">
            <rect x="300" y="50" width="160" height="90" rx="8" class="er-table-box" />
            <rect x="300" y="50" width="160" height="28" rx="8" fill="url(#headerRd)" />
            <text x="315" y="68" class="er-table-title" fill="#FFF">Key Metadata</text>
            <text x="315" y="98" class="er-field-text">⚙️ TTL Expiry</text>
            <rect x="405" y="88" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="415" y="98" class="er-type-badge" fill="var(--accent-cyan)">INT</text>
            <text x="315" y="118" class="er-field-text">⚙️ Max-Idle</text>
            <rect x="405" y="108" width="45" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="415" y="118" class="er-type-badge" fill="var(--accent-cyan)">INT</text>
          </g>
          <path d="M230 78 C265 78, 265 98, 300 98" class="er-relation-line" stroke-width="2.5" />
          <circle cx="234" cy="78" r="4" fill="var(--accent-primary)" />
          <circle cx="296" cy="98" r="4" fill="var(--accent-primary)" />
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="20" y="25" class="chart-text-title">Redis Cache-Hit Efficiency Rate</text>
          <path d="M 180 140 A 70 70 0 0 1 320 140" stroke="var(--border-color)" stroke-width="12" stroke-linecap="round" fill="none" />
          <path d="M 180 140 A 70 70 0 0 1 315 125" stroke="var(--accent-primary)" stroke-width="12" stroke-linecap="round" fill="none" class="chart-line-glow" />
          <line x1="250" y1="140" x2="310" y2="120" stroke="var(--accent-yellow)" stroke-width="4" stroke-linecap="round" class="chart-needle" />
          <circle cx="250" cy="140" r="8" fill="var(--accent-yellow)" />
          <text x="225" y="165" class="chart-text-value" font-size="16">96.8%</text>
          <text x="215" y="182" class="chart-text">Cache Hit Ratio</text>
        </svg>
      `
    }
  ],
  sqlite: [
    {
      id: 'sqlite_schema',
      name: 'Local Assets Registry (sqlite_schema.sql)',
      fileName: 'sqlite_schema.sql',
      code: `SELECT 
  name, 
  size_kb, 
  format 
FROM assets 
LIMIT 3;`,
      headers: ['name', 'size_kb', 'format'],
      rows: [
        ['"logo_dark.svg"', '12', '"svg"'],
        ['"hero_banner.webp"', '412', '"webp"'],
        ['"dashboard_mockup.png"', '890', '"png"']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">SCAN TABLE assets</div>
            <div class="node-details">Cost: O(N) | Limit Scan: 3 Rows</div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowSq" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerSq" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#003B57"/>
              <stop offset="100%" stop-color="#001824"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowSq)">
            <rect x="150" y="30" width="200" height="130" rx="8" class="er-table-box" />
            <rect x="150" y="30" width="200" height="28" rx="8" fill="url(#headerSq)" />
            <text x="165" y="48" class="er-table-title" fill="#FFF">assets</text>
            <text x="165" y="78" class="er-field-text er-pk">🔑 id</text>
            <rect x="290" y="68" width="50" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="297" y="78" class="er-type-badge" fill="var(--accent-cyan)">INTEGER</text>
            <text x="165" y="98" class="er-field-text">⚙️ name</text>
            <rect x="290" y="88" width="50" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="303" y="98" class="er-type-badge" fill="var(--accent-yellow)">TEXT</text>
            <text x="165" y="118" class="er-field-text">⚙️ size_kb</text>
            <rect x="290" y="108" width="50" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="297" y="118" class="er-type-badge" fill="var(--accent-cyan)">INTEGER</text>
            <text x="165" y="138" class="er-field-text">⚙️ format</text>
            <rect x="290" y="128" width="50" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="303" y="138" class="er-type-badge" fill="var(--accent-yellow)">TEXT</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="20" y="25" class="chart-text-title">Asset Formats Size Distribution (KB)</text>
          <circle cx="160" cy="110" r="50" stroke="var(--accent-cyan)" stroke-width="24" stroke-dasharray="190 314" stroke-dashoffset="0" fill="none" />
          <circle cx="160" cy="110" r="50" stroke="var(--accent-primary)" stroke-width="24" stroke-dasharray="90 314" stroke-dashoffset="-190" fill="none" />
          <circle cx="160" cy="110" r="50" stroke="var(--accent-purple)" stroke-width="24" stroke-dasharray="34 314" stroke-dashoffset="-280" fill="none" />
          <circle cx="160" cy="110" r="38" fill="var(--surface-client)" />
          <rect x="280" y="60" width="12" height="12" rx="3" fill="var(--accent-cyan)" />
          <text x="300" y="70" class="chart-text-value">png (67.7%)</text>
          <rect x="280" y="90" width="12" height="12" rx="3" fill="var(--accent-primary)" />
          <text x="300" y="100" class="chart-text-value">webp (31.3%)</text>
          <rect x="280" y="120" width="12" height="12" rx="3" fill="var(--accent-purple)" />
          <text x="300" y="130" class="chart-text-value">svg (1.0%)</text>
        </svg>
      `
    }
  ],
  oracle: [
    {
      id: 'oracle_query',
      name: 'Department Salary Audit (oracle_query.sql)',
      fileName: 'oracle_query.sql',
      code: `SELECT 
  employee_id, 
  first_name, 
  salary 
FROM employees 
WHERE department_id = 90;`,
      headers: ['employee_id', 'first_name', 'salary'],
      rows: [
        ['100', 'Steven', '$24,000.00'],
        ['101', 'Neena', '$17,000.00'],
        ['102', 'Lex', '$17,000.00']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">SELECT STATEMENT</div>
            <div class="node-details">Cost: 3 | Cardinality: 3 | Bytes: 252</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-node leaf">
            <div class="node-title">TABLE ACCESS BY INDEX ROWID: employees</div>
            <div class="node-details">Index: emp_dept_idx (dept_id = 90)</div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowOr" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerOr" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F80000"/>
              <stop offset="100%" stop-color="#800000"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowOr)">
            <rect x="150" y="30" width="200" height="130" rx="8" class="er-table-box" />
            <rect x="150" y="30" width="200" height="28" rx="8" fill="url(#headerOr)" />
            <text x="165" y="48" class="er-table-title" fill="#FFF">employees (HR Schema)</text>
            <text x="165" y="78" class="er-field-text er-pk">🔑 employee_id</text>
            <rect x="290" y="68" width="50" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="298" y="78" class="er-type-badge" fill="var(--accent-cyan)">NUMBER</text>
            <text x="165" y="98" class="er-field-text">⚙️ first_name</text>
            <rect x="290" y="88" width="50" height="14" rx="3" fill="rgba(245,158,11,0.15)" />
            <text x="296" y="98" class="er-type-badge" fill="var(--accent-yellow)">VARCHAR2</text>
            <text x="165" y="118" class="er-field-text">⚙️ salary</text>
            <rect x="290" y="108" width="50" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="298" y="118" class="er-type-badge" fill="var(--accent-green)">NUMBER</text>
            <text x="165" y="138" class="er-field-text">🔗 department_id</text>
            <rect x="290" y="128" width="50" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="298" y="138" class="er-type-badge" fill="var(--accent-cyan)">NUMBER</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="orColGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent-yellow)"/>
              <stop offset="100%" stop-color="var(--accent-purple)"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">Employees Salary Distribution (Department 90)</text>
          <line x1="50" y1="150" x2="450" y2="150" class="chart-axis-line" />
          <line x1="50" y1="100" x2="450" y2="100" class="chart-grid-line" />
          <line x1="50" y1="50" x2="450" y2="50" class="chart-grid-line" />
          <text x="25" y="153" class="chart-text">$0</text>
          <text x="15" y="103" class="chart-text">$12k</text>
          <text x="15" y="53" class="chart-text">$24k</text>
          <rect x="90" y="50" width="60" height="100" rx="4" fill="url(#orColGrad)" class="chart-bar-glow" />
          <text x="96" y="38" class="chart-text-value">$24,000</text>
          <text x="100" y="170" class="chart-text">Steven (ID 100)</text>
          <rect x="220" y="79" width="60" height="71" rx="4" fill="url(#orColGrad)" class="chart-bar-glow" style="animation-delay: 0.15s;" />
          <text x="226" y="67" class="chart-text-value">$17,000</text>
          <text x="230" y="170" class="chart-text">Neena (ID 101)</text>
          <rect x="350" y="79" width="60" height="71" rx="4" fill="url(#orColGrad)" class="chart-bar-glow" style="animation-delay: 0.3s;" />
          <text x="356" y="67" class="chart-text-value">$17,000</text>
          <text x="360" y="170" class="chart-text">Lex (ID 102)</text>
        </svg>
      `
    }
  ],
  duckdb: [
    {
      id: 'parquet_olap',
      name: 'Parquet Direct Scan OLAP (parquet_scan.sql)',
      fileName: 'parquet_scan.sql',
      code: `SELECT 
  vendor_id, 
  COUNT(*) AS trip_count, 
  ROUND(AVG(total_amount), 2) AS avg_fare 
FROM read_parquet('s3://analytics-lake/taxi_2026/*.parquet') 
GROUP BY vendor_id 
ORDER BY trip_count DESC;`,
      headers: ['vendor_id', 'trip_count', 'avg_fare'],
      rows: [
        ['1 (Creative Mobile)', '1,420,890', '$18.45'],
        ['2 (VeriFone Inc)', '1,194,302', '$19.10']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">HASH_GROUP_BY (vendor_id)</div>
            <div class="node-details">Cost: 14.8 | Aggregates: [count(*), avg(total_amount)]</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node leaf">
              <div class="node-title">PARQUET_SCAN (Parallel 8 Workers)</div>
              <div class="node-details">Source: s3://analytics-lake/taxi_2026/*.parquet | Rows: 2,615,192</div>
            </div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowDk" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerDk" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#D4AF37"/>
              <stop offset="100%" stop-color="#8C6F12"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowDk)">
            <rect x="140" y="25" width="220" height="145" rx="8" class="er-table-box" />
            <rect x="140" y="25" width="220" height="28" rx="8" fill="url(#headerDk)" />
            <text x="155" y="43" class="er-table-title" fill="#FFF">parquet_scan (taxi_2026)</text>
            <text x="155" y="73" class="er-field-text er-pk">🔑 vendor_id</text>
            <rect x="285" y="63" width="60" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="295" y="73" class="er-type-badge" fill="var(--accent-cyan)">VARCHAR</text>
            <text x="155" y="93" class="er-field-text">⚙️ trip_count</text>
            <rect x="285" y="83" width="60" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="297" y="93" class="er-type-badge" fill="var(--accent-cyan)">BIGINT</text>
            <text x="155" y="113" class="er-field-text">⚙️ total_amount</text>
            <rect x="285" y="103" width="60" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="297" y="113" class="er-type-badge" fill="var(--accent-green)">DOUBLE</text>
            <text x="155" y="133" class="er-field-text">⚙️ avg_fare</text>
            <rect x="285" y="123" width="60" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="297" y="133" class="er-type-badge" fill="var(--accent-green)">DOUBLE</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="dkColGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FBBF24"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">DuckDB In-Memory OLAP Trip Counts by Vendor</text>
          <line x1="50" y1="150" x2="450" y2="150" class="chart-axis-line" />
          <line x1="50" y1="100" x2="450" y2="100" class="chart-grid-line" />
          <line x1="50" y1="50" x2="450" y2="50" class="chart-grid-line" />
          <text x="25" y="153" class="chart-text">0</text>
          <text x="15" y="103" class="chart-text">750k</text>
          <text x="17" y="53" class="chart-text">1.5M</text>
          <rect x="110" y="55" width="90" height="95" rx="4" fill="url(#dkColGrad)" class="chart-bar-glow" />
          <text x="120" y="45" class="chart-text-value">1,420,890</text>
          <text x="110" y="170" class="chart-text">Creative Mobile</text>
          <rect x="280" y="70" width="90" height="80" rx="4" fill="url(#dkColGrad)" class="chart-bar-glow" style="animation-delay: 0.15s;" />
          <text x="290" y="60" class="chart-text-value">1,194,302</text>
          <text x="285" y="170" class="chart-text">VeriFone Inc</text>
        </svg>
      `
    }
  ],
  clickhouse: [
    {
      id: 'clickstream_hits',
      name: 'Real-Time Clickstream Analytics (web_hits.sql)',
      fileName: 'web_hits.sql',
      code: `SELECT 
  toStartOfHour(EventTime) AS hour_bucket,
  count() AS pageviews,
  uniqExact(UserID) AS unique_visitors
FROM clickstream.hits
WHERE EventDate = today()
GROUP BY hour_bucket
ORDER BY hour_bucket DESC
LIMIT 3;`,
      headers: ['hour_bucket', 'pageviews', 'unique_visitors'],
      rows: [
        ['2026-08-18 21:00:00', '482,910', '98,400'],
        ['2026-08-18 20:00:00', '512,300', '104,210'],
        ['2026-08-18 19:00:00', '490,120', '99,840']
      ],
      explainPlan: `
        <div class="explain-plan-tree">
          <div class="explain-node root">
            <div class="node-title">Expression (Projection)</div>
            <div class="node-details">Cost: 0.08 | Vectorized SIMD Blocks</div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node branch">
              <div class="node-title">AggregatingMergeTree (hour_bucket)</div>
              <div class="node-details">Pageviews: 1,485,330 | Columnar Memory Read</div>
            </div>
          </div>
          <div class="explain-connector">│</div>
          <div class="explain-row">
            <div class="explain-node leaf">
              <div class="node-title">ReadFromMergeTree (clickstream.hits)</div>
              <div class="node-details">Partitions: 4 | Threads: 16 | Rate: 48M rows/sec</div>
            </div>
          </div>
        </div>
      `,
      erDiagram: `
        <svg class="er-diagram-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="erShadowCh" x="-10%" y="-10%" width="125%" height="125%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="headerCh" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FF6600"/>
              <stop offset="100%" stop-color="#993D00"/>
            </linearGradient>
          </defs>
          <g filter="url(#erShadowCh)">
            <rect x="135" y="25" width="230" height="145" rx="8" class="er-table-box" />
            <rect x="135" y="25" width="230" height="28" rx="8" fill="url(#headerCh)" />
            <text x="150" y="43" class="er-table-title" fill="#FFF">clickstream.hits (MergeTree)</text>
            <text x="150" y="73" class="er-field-text er-pk">🔑 EventTime</text>
            <rect x="285" y="63" width="65" height="14" rx="3" fill="rgba(139,92,246,0.15)" />
            <text x="290" y="73" class="er-type-badge" fill="var(--accent-purple)">DateTime</text>
            <text x="150" y="93" class="er-field-text">⚙️ UserID</text>
            <rect x="285" y="83" width="65" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="295" y="93" class="er-type-badge" fill="var(--accent-cyan)">UInt64</text>
            <text x="150" y="113" class="er-field-text">⚙️ pageviews</text>
            <rect x="285" y="103" width="65" height="14" rx="3" fill="rgba(6,182,212,0.15)" />
            <text x="295" y="113" class="er-type-badge" fill="var(--accent-cyan)">UInt32</text>
            <text x="150" y="133" class="er-field-text">⚙️ unique_visitors</text>
            <rect x="285" y="123" width="65" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
            <text x="292" y="133" class="er-type-badge" fill="var(--accent-green)">UInt32</text>
          </g>
        </svg>
      `,
      chart: `
        <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="chColGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FF6600"/>
              <stop offset="100%" stop-color="#FBBF24"/>
            </linearGradient>
          </defs>
          <text x="20" y="25" class="chart-text-title">ClickHouse Hourly Pageviews Stream</text>
          <line x1="50" y1="150" x2="450" y2="150" class="chart-axis-line" />
          <line x1="50" y1="100" x2="450" y2="100" class="chart-grid-line" />
          <line x1="50" y1="50" x2="450" y2="50" class="chart-grid-line" />
          <text x="25" y="153" class="chart-text">0</text>
          <text x="15" y="103" class="chart-text">300k</text>
          <text x="15" y="53" class="chart-text">600k</text>
          <rect x="90" y="65" width="70" height="85" rx="4" fill="url(#chColGrad)" class="chart-bar-glow" />
          <text x="96" y="53" class="chart-text-value">482,910</text>
          <text x="100" y="170" class="chart-text">21:00</text>
          <rect x="220" y="60" width="70" height="90" rx="4" fill="url(#chColGrad)" class="chart-bar-glow" style="animation-delay: 0.15s;" />
          <text x="226" y="48" class="chart-text-value">512,300</text>
          <text x="230" y="170" class="chart-text">20:00</text>
          <rect x="350" y="63" width="70" height="87" rx="4" fill="url(#chColGrad)" class="chart-bar-glow" style="animation-delay: 0.3s;" />
          <text x="356" y="51" class="chart-text-value">490,120</text>
          <text x="360" y="170" class="chart-text">19:00</text>
        </svg>
      `
    }
  ]
};

// Engine Metadata Config
const engineDefaults = {
  postgres: { name: 'PostgreSQL', port: '5432', db: 'postgres_db', badgeClass: 'pg', badgeText: 'Pg', type: 'SQL • port 5432' },
  mysql: { name: 'MySQL', port: '3306', db: 'mysql_prod', badgeClass: 'my', badgeText: 'My', type: 'SQL • port 3306' },
  mongodb: { name: 'MongoDB', port: '27017', db: 'production_cluster', badgeClass: 'mg', badgeText: 'Mg', type: 'NoSQL • MongoDB Atlas' },
  redis: { name: 'Redis', port: '6379', db: '0 (cache)', badgeClass: 'rd', badgeText: 'Rd', type: 'Key-Value • port 6379' },
  sqlite: { name: 'SQLite', port: 'local file', db: 'app_data.db', badgeClass: 'sq', badgeText: 'Sq', type: 'Embedded • sqlite.db' },
  oracle: { name: 'Oracle', port: '1521', db: 'ORCL_WAREHOUSE', badgeClass: 'or', badgeText: 'Or', type: 'SQL • port 1521' },
  duckdb: { name: 'DuckDB', port: 'in-memory', db: 'lakehouse.duckdb', badgeClass: 'dk', badgeText: 'Dk', type: 'OLAP • In-Memory' },
  clickhouse: { name: 'ClickHouse', port: '8123', db: 'default', badgeClass: 'ch', badgeText: 'Ch', type: 'Columnar • port 8123' }
};

/* ==========================================
   Active State & Data Store
   ========================================== */

let dbData = {
  postgres: {
    engine: 'postgres',
    connectionName: 'production-postgres-db',
    connectionType: 'SQL • port 5432',
    statusMessage: 'Ready to execute. Press Run Query.',
    statusMetrics: 'Query duration: -- | Rows: --',
    tabs: [
      {
        id: 'tab-pg-1',
        fileName: 'weekly_aggregates.sql',
        code: dbTemplates.postgres[0].code,
        headers: dbTemplates.postgres[0].headers,
        rows: dbTemplates.postgres[0].rows,
        explainPlan: dbTemplates.postgres[0].explainPlan,
        erDiagram: dbTemplates.postgres[0].erDiagram,
        chart: dbTemplates.postgres[0].chart,
        executed: false
      }
    ],
    activeTabId: 'tab-pg-1'
  },
  mysql: {
    engine: 'mysql',
    connectionName: 'prod-mysql-store',
    connectionType: 'SQL • port 3306',
    statusMessage: 'Ready to execute. Press Run Query.',
    statusMetrics: 'Query duration: -- | Rows: --',
    tabs: [
      {
        id: 'tab-my-1',
        fileName: 'mysql_tables.sql',
        code: dbTemplates.mysql[0].code,
        headers: dbTemplates.mysql[0].headers,
        rows: dbTemplates.mysql[0].rows,
        explainPlan: dbTemplates.mysql[0].explainPlan,
        erDiagram: dbTemplates.mysql[0].erDiagram,
        chart: dbTemplates.mysql[0].chart,
        executed: false
      }
    ],
    activeTabId: 'tab-my-1'
  },
  mongodb: {
    engine: 'mongodb',
    connectionName: 'marketing-nosql-cluster',
    connectionType: 'NoSQL • MongoDB Atlas',
    statusMessage: 'Ready to execute. Press Run Query.',
    statusMetrics: 'Execution time: -- | Shard hits: --',
    tabs: [
      {
        id: 'tab-mg-1',
        fileName: 'events_aggregation.js',
        code: dbTemplates.mongodb[0].code,
        headers: dbTemplates.mongodb[0].headers,
        rows: dbTemplates.mongodb[0].rows,
        explainPlan: dbTemplates.mongodb[0].explainPlan,
        erDiagram: dbTemplates.mongodb[0].erDiagram,
        chart: dbTemplates.mongodb[0].chart,
        executed: false
      }
    ],
    activeTabId: 'tab-mg-1'
  },
  redis: {
    engine: 'redis',
    connectionName: 'billing-redis-cache',
    connectionType: 'Key-Value • port 6379',
    statusMessage: 'Ready to execute. Press Run Query.',
    statusMetrics: 'Ping latency: -- | Memory read: --',
    tabs: [
      {
        id: 'tab-rd-1',
        fileName: 'session_lookup.redis',
        code: dbTemplates.redis[0].code,
        headers: dbTemplates.redis[0].headers,
        rows: dbTemplates.redis[0].rows,
        explainPlan: dbTemplates.redis[0].explainPlan,
        erDiagram: dbTemplates.redis[0].erDiagram,
        chart: dbTemplates.redis[0].chart,
        executed: false
      }
    ],
    activeTabId: 'tab-rd-1'
  },
  sqlite: {
    engine: 'sqlite',
    connectionName: 'local-sqlite-cache',
    connectionType: 'Embedded • sqlite.db',
    statusMessage: 'Ready to execute. Press Run Query.',
    statusMetrics: 'Local SQLite read: -- | Rows: --',
    tabs: [
      {
        id: 'tab-sq-1',
        fileName: 'sqlite_schema.sql',
        code: dbTemplates.sqlite[0].code,
        headers: dbTemplates.sqlite[0].headers,
        rows: dbTemplates.sqlite[0].rows,
        explainPlan: dbTemplates.sqlite[0].explainPlan,
        erDiagram: dbTemplates.sqlite[0].erDiagram,
        chart: dbTemplates.sqlite[0].chart,
        executed: false
      }
    ],
    activeTabId: 'tab-sq-1'
  },
  oracle: {
    engine: 'oracle',
    connectionName: 'corporate-oracle-warehouse',
    connectionType: 'SQL • port 1521',
    statusMessage: 'Ready to execute. Press Run Query.',
    statusMetrics: 'PL/SQL compile & run: -- | Rows: --',
    tabs: [
      {
        id: 'tab-or-1',
        fileName: 'oracle_query.sql',
        code: dbTemplates.oracle[0].code,
        headers: dbTemplates.oracle[0].headers,
        rows: dbTemplates.oracle[0].rows,
        explainPlan: dbTemplates.oracle[0].explainPlan,
        erDiagram: dbTemplates.oracle[0].erDiagram,
        chart: dbTemplates.oracle[0].chart,
        executed: false
      }
    ],
    activeTabId: 'tab-or-1'
  }
};

let currentDbKey = 'postgres';
let currentResultTab = 'data-grid';

/* ==========================================
   Interactive Component Initializer
   ========================================== */

function initClient() {
  bindSidebarEvents();
  bindModalEvents();
  bindEditorTabsEvents();
  bindEditorEvents();
  bindOutputTabsEvents();
  bindHeroBadges();

  // Expose runMockQuery globally so buttons inside results ready states can trigger it
  window.triggerRunQuery = runMockQuery;

  // Render initial postgres view in ready-to-run state
  renderConnection(currentDbKey);
}

// 1. Sidebar Connections Navigation
function bindSidebarEvents() {
  const connectionList = document.getElementById('connection-list');
  const searchInput = document.getElementById('sidebar-search-input');
  const addConnBtn = document.getElementById('add-conn-btn');

  // Filter connections search
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
      const items = connectionList.querySelectorAll('.connection-item');
      items.forEach(item => {
        const name = item.querySelector('.connection-name').textContent.toLowerCase();
        const type = item.querySelector('.connection-type').textContent.toLowerCase();
        if (name.includes(val) || type.includes(val)) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // "+" button on Database Navigator opens Modal
  if (addConnBtn) {
    addConnBtn.addEventListener('click', () => {
      openNewConnectionModal();
    });
  }
}

// Render connection item click and delete handling
function attachConnectionItemEvents(item) {
  const dbKey = item.getAttribute('data-db');
  
  item.addEventListener('click', (e) => {
    // If delete button clicked, ignore switch
    if (e.target.closest('.conn-delete-btn')) return;

    if (dbKey && dbData[dbKey]) {
      currentDbKey = dbKey;
      document.querySelectorAll('.connection-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      renderConnection(dbKey);
    }
  });

  const deleteBtn = item.querySelector('.conn-delete-btn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteConnection(dbKey, item);
    });
  }
}

function deleteConnection(dbKey, itemElement) {
  if (confirm(`Remove connection "${dbData[dbKey]?.connectionName || dbKey}" from navigator?`)) {
    delete dbData[dbKey];
    itemElement.remove();

    // If active was deleted, switch to postgres or first available
    if (currentDbKey === dbKey) {
      const firstKey = Object.keys(dbData)[0];
      if (firstKey) {
        currentDbKey = firstKey;
        const firstItem = document.querySelector(`.connection-item[data-db="${firstKey}"]`);
        if (firstItem) firstItem.classList.add('active');
        renderConnection(firstKey);
      }
    }
  }
}

// Render active connection, its tabs, editor, and results
function renderConnection(dbKey) {
  const dbInfo = dbData[dbKey];
  if (!dbInfo) return;

  const activeConnectionBadge = document.getElementById('active-connection-badge');
  if (activeConnectionBadge) {
    activeConnectionBadge.innerHTML = `<span class="connection-status-dot active"></span> ${dbInfo.connectionName}`;
  }

  // Render Tabs Bar
  renderEditorTabs(dbKey);

  // Render Active Tab Content in editor
  const activeTab = getActiveTab(dbKey);
  if (activeTab) {
    const editorCodeContent = document.getElementById('editor-code-content');
    if (editorCodeContent) {
      editorCodeContent.innerText = activeTab.code;
      updateLineNumbers(activeTab.code);
    }
  }

  // Render Results panel (Data Grid, Explain Plan, ER Diagram, Charts)
  renderResults(dbKey);
}

function getActiveTab(dbKey) {
  const dbInfo = dbData[dbKey];
  if (!dbInfo || !dbInfo.tabs || !dbInfo.tabs.length) return null;
  return dbInfo.tabs.find(t => t.id === dbInfo.activeTabId) || dbInfo.tabs[0];
}

// 2. Editor Tabs Navigation & "+" Tab Creator
function bindEditorTabsEvents() {
  const addScriptTabBtn = document.getElementById('add-script-tab-btn');
  if (addScriptTabBtn) {
    addScriptTabBtn.addEventListener('click', () => {
      createNewScriptTab(currentDbKey);
    });
  }
}

function renderEditorTabs(dbKey) {
  const dbInfo = dbData[dbKey];
  const tabsContainer = document.getElementById('editor-tabs-container');
  const addBtn = document.getElementById('add-script-tab-btn');
  if (!tabsContainer || !dbInfo) return;

  // Clear existing tabs (except add button)
  const existingTabs = tabsContainer.querySelectorAll('.editor-tab');
  existingTabs.forEach(t => t.remove());

  dbInfo.tabs.forEach(tab => {
    const tabEl = document.createElement('div');
    tabEl.className = `editor-tab ${tab.id === dbInfo.activeTabId ? 'active' : ''}`;
    tabEl.setAttribute('data-tab-id', tab.id);
    tabEl.innerHTML = `
      <span class="tab-title">${tab.fileName}</span>
      <span class="tab-close" title="Close Tab">×</span>
    `;

    // Click tab to switch
    tabEl.addEventListener('click', (e) => {
      if (e.target.classList.contains('tab-close')) return;
      dbInfo.activeTabId = tab.id;
      renderConnection(dbKey);
    });

    // Close tab
    const closeBtn = tabEl.querySelector('.tab-close');
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeScriptTab(dbKey, tab.id);
    });

    tabsContainer.insertBefore(tabEl, addBtn);
  });
}

function createNewScriptTab(dbKey) {
  const dbInfo = dbData[dbKey];
  if (!dbInfo) return;

  const engine = dbInfo.engine || 'postgres';
  const ext = engine === 'mongodb' ? 'js' : (engine === 'redis' ? 'redis' : 'sql');
  const tabNum = dbInfo.tabs.length + 1;
  const fileName = `query_script_${tabNum}.${ext}`;
  const newTabId = `tab-${Date.now()}`;

  let defaultSnippet = `-- Query script on ${dbInfo.connectionName}\nSELECT * FROM ${dbInfo.engine === 'postgres' ? 'users' : 'records'} LIMIT 10;`;
  if (engine === 'mongodb') defaultSnippet = `// MongoDB Query\ndb.collection.find({}).limit(10);`;
  if (engine === 'redis') defaultSnippet = `# Redis command\nKEYS *`;

  const newTab = {
    id: newTabId,
    fileName: fileName,
    code: defaultSnippet,
    headers: ['id', 'record_name', 'status', 'created_at'],
    rows: [
      ['1', '"sample_entry_01"', '"active"', '2026-08-18'],
      ['2', '"sample_entry_02"', '"active"', '2026-08-18'],
      ['3', '"sample_entry_03"', '"pending"', '2026-08-18']
    ],
    explainPlan: `
      <div class="explain-plan-tree">
        <div class="explain-node root">
          <div class="node-title">Execution Plan (${fileName})</div>
          <div class="node-details">Cost: 0.00..12.50 | Rows: 3 | Scan: Sequential Scan</div>
        </div>
      </div>
    `,
    erDiagram: dbInfo.tabs[0]?.erDiagram || `
      <div style="padding: 40px; text-align: center; color: var(--text-muted);">
        <p>ER Diagram for ${dbInfo.connectionName} generated dynamically.</p>
      </div>
    `,
    chart: dbInfo.tabs[0]?.chart || `
      <svg class="chart-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="20" y="25" class="chart-text-title">Custom Script Metrics Distribution</text>
        <line x1="50" y1="150" x2="450" y2="150" class="chart-axis-line" />
        <line x1="50" y1="100" x2="450" y2="100" class="chart-grid-line" />
        <rect x="100" y="70" width="70" height="80" rx="4" fill="var(--accent-primary)" class="chart-bar-glow" />
        <rect x="220" y="50" width="70" height="100" rx="4" fill="var(--accent-cyan)" class="chart-bar-glow" style="animation-delay: 0.15s;" />
        <rect x="340" y="90" width="70" height="60" rx="4" fill="var(--accent-green)" class="chart-bar-glow" style="animation-delay: 0.3s;" />
      </svg>
    `,
    executed: false
  };

  dbInfo.tabs.push(newTab);
  dbInfo.activeTabId = newTabId;
  renderConnection(dbKey);
}

function closeScriptTab(dbKey, tabId) {
  const dbInfo = dbData[dbKey];
  if (!dbInfo || dbInfo.tabs.length <= 1) {
    alert('At least one query script tab must remain open.');
    return;
  }

  const idx = dbInfo.tabs.findIndex(t => t.id === tabId);
  if (idx !== -1) {
    dbInfo.tabs.splice(idx, 1);
    if (dbInfo.activeTabId === tabId) {
      dbInfo.activeTabId = dbInfo.tabs[Math.max(0, idx - 1)].id;
    }
    renderConnection(dbKey);
  }
}

// 3. Editor Events (Editable code, line numbers, formatting, Run Query)
function bindEditorEvents() {
  const editorCodeContent = document.getElementById('editor-code-content');
  const btnRunQuery = document.getElementById('btn-run-query');
  const btnFormat = document.getElementById('btn-format-query');

  if (editorCodeContent) {
    editorCodeContent.addEventListener('input', () => {
      const currentCode = editorCodeContent.innerText;
      updateLineNumbers(currentCode);

      // Save code to active tab in memory
      const activeTab = getActiveTab(currentDbKey);
      if (activeTab) {
        activeTab.code = currentCode;
      }
    });

    // Support Tab key indentation inside editor
    editorCodeContent.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        document.execCommand('insertText', false, '  ');
      }
    });
  }

  if (btnFormat) {
    btnFormat.addEventListener('click', () => {
      formatEditorCode();
    });
  }

  if (btnRunQuery) {
    btnRunQuery.addEventListener('click', () => {
      runMockQuery();
    });
  }

  // Keyboard shortcut F5 or Ctrl+Enter to run query
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F5' || (e.ctrlKey && e.key === 'Enter')) {
      e.preventDefault();
      runMockQuery();
    }
  });
}

function updateLineNumbers(codeText) {
  const lineNumbersEl = document.getElementById('editor-line-numbers');
  if (!lineNumbersEl) return;
  const lines = (codeText || '').split('\n').length || 1;
  let html = '';
  for (let i = 1; i <= Math.max(lines, 4); i++) {
    html += `<span>${i}</span>`;
  }
  lineNumbersEl.innerHTML = html;
}

function formatEditorCode() {
  const editorCodeContent = document.getElementById('editor-code-content');
  if (!editorCodeContent) return;
  let raw = editorCodeContent.innerText;

  // SQL Keyword standard upper-casing
  const keywords = ['SELECT', 'FROM', 'WHERE', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'JOIN', 'ON', 'GROUP BY', 'ORDER BY', 'LIMIT', 'AS', 'COUNT', 'ROUND', 'AVG', 'SUM', 'MAX', 'MIN', 'HAVING', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE TABLE', 'DROP TABLE', 'ALTER TABLE', 'AND', 'OR', 'NOT', 'IN', 'IS NULL', 'IS NOT NULL', 'DESC', 'ASC', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END'];
  
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b${kw}\\b`, 'gi');
    raw = raw.replace(regex, kw);
  });

  editorCodeContent.innerText = raw;
  const activeTab = getActiveTab(currentDbKey);
  if (activeTab) activeTab.code = raw;
  updateLineNumbers(raw);

  // Flash format button feedback
  const btn = document.getElementById('btn-format-query');
  if (btn) {
    const orig = btn.innerText;
    btn.innerText = '✓ Formatted';
    setTimeout(() => btn.innerText = orig, 1000);
  }
}

// 4. Output Tabs Navigation (Data Grid, Explain Plan, ER Diagram, Charts)
function bindOutputTabsEvents() {
  const resultsTabs = document.querySelectorAll('.results-tab-btn');
  resultsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      if (target) {
        currentResultTab = target;
        resultsTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        switchPanelView(target);
      }
    });
  });
}

function createEmptyStateHTML(fileName, connectionName, type, title, description) {
  let iconSvg = '';
  if (type === 'grid') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`;
  } else if (type === 'plan') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m5.66-5.66l4.24-4.24"/></svg>`;
  } else if (type === 'diagram') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="8" height="6" rx="1"/><rect x="14" y="3" width="8" height="6" rx="1"/><rect x="8" y="15" width="8" height="6" rx="1"/><path d="M6 9v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9"/><path d="M12 13v2"/></svg>`;
  } else {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
  }

  return `
    <div class="results-empty-state">
      <div class="empty-state-icon-wrapper">
        ${iconSvg}
      </div>
      <h3 class="empty-state-title">${title}</h3>
      <p class="empty-state-desc">${description}</p>
      <button class="btn-run-prompt" onclick="window.triggerRunQuery && window.triggerRunQuery()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
        Run Query (F5 / Ctrl+Enter)
      </button>
    </div>
  `;
}

function renderResults(dbKey) {
  const dbInfo = dbData[dbKey];
  const activeTab = getActiveTab(dbKey);
  if (!dbInfo || !activeTab) return;

  const panelDataGrid = document.getElementById('panel-data-grid');
  const panelExplainPlan = document.getElementById('panel-explain-plan');
  const panelErDiagram = document.getElementById('panel-er-diagram');
  const panelCharts = document.getElementById('panel-charts');
  const statusMsgEl = document.getElementById('status-message');
  const statusMetricsEl = document.getElementById('status-metrics');

  // If query not run yet, render the clean ready state on all tabs
  if (!activeTab.executed) {
    if (panelDataGrid) {
      panelDataGrid.innerHTML = createEmptyStateHTML(
        activeTab.fileName,
        dbInfo.connectionName,
        'grid',
        'Query Ready to Execute',
        `Click "Run Query" (or press Ctrl+Enter / F5) to execute <strong>${activeTab.fileName}</strong> on <strong>${dbInfo.connectionName}</strong> and populate the tabular Data Grid.`
      );
    }
    if (panelExplainPlan) {
      panelExplainPlan.innerHTML = createEmptyStateHTML(
        activeTab.fileName,
        dbInfo.connectionName,
        'plan',
        'Explain Plan Ready',
        `Execute <strong>${activeTab.fileName}</strong> to compute execution costs, node scans, and the visual execution plan tree.`
      );
    }
    if (panelErDiagram) {
      panelErDiagram.innerHTML = createEmptyStateHTML(
        activeTab.fileName,
        dbInfo.connectionName,
        'diagram',
        'ER Diagram Visualizer Ready',
        `Execute <strong>${activeTab.fileName}</strong> to inspect schema topology, keys, and relational entity diagrams.`
      );
    }
    if (panelCharts) {
      panelCharts.innerHTML = createEmptyStateHTML(
        activeTab.fileName,
        dbInfo.connectionName,
        'chart',
        'Charts & Analytics Ready',
        `Execute <strong>${activeTab.fileName}</strong> to compute and plot dynamic analytical graphs and metrics.`
      );
    }

    if (statusMsgEl) statusMsgEl.textContent = `Connected to ${dbInfo.connectionName} • Ready to execute query.`;
    if (statusMetricsEl) statusMetricsEl.textContent = `Press Run Query (F5 / Ctrl+Enter)`;
    return;
  }

  // If executed, render all 4 rich views!
  // 1. Data Grid
  if (panelDataGrid) {
    let theadHTML = '<tr>';
    (activeTab.headers || ['result']).forEach(h => {
      theadHTML += `<th>${h}</th>`;
    });
    theadHTML += '</tr>';

    let tbodyHTML = '';
    (activeTab.rows || []).forEach(row => {
      tbodyHTML += '<tr>';
      row.forEach((cell, idx) => {
        const isNum = !isNaN(String(cell).replace(/[\$,",%,KB,ms]/g, '').trim());
        const tdClass = idx === 0 ? 'cell-text font-bold' : (isNum ? 'cell-number' : 'cell-text');
        tbodyHTML += `<td class="${tdClass}">${cell}</td>`;
      });
      tbodyHTML += '</tr>';
    });

    panelDataGrid.innerHTML = `
      <div class="table-responsive">
        <table class="grid-table" id="data-grid-table">
          <thead>${theadHTML}</thead>
          <tbody>${tbodyHTML}</tbody>
        </table>
      </div>
    `;
  }

  // 2. Explain Plan
  if (panelExplainPlan) {
    panelExplainPlan.innerHTML = `
      <div class="explain-plan-tree" id="explain-plan-container">
        ${activeTab.explainPlan || `<div class="explain-node root"><div class="node-title">Dynamic Plan</div><div class="node-details">Cost: 0.00..15.00 | Rows: ${activeTab.rows?.length || 1}</div></div>`}
      </div>
    `;
  }

  // 3. ER Diagram
  if (panelErDiagram) {
    panelErDiagram.innerHTML = `
      <div class="er-diagram-container" id="er-diagram-svg-wrapper">
        ${activeTab.erDiagram || dbInfo.tabs[0]?.erDiagram || '<div style="padding: 40px; text-align: center; color: var(--text-muted);"><p>Schema visualizer ready.</p></div>'}
      </div>
    `;
  }

  // 4. Charts
  if (panelCharts) {
    panelCharts.innerHTML = `
      <div class="charts-container" id="charts-wrapper">
        ${activeTab.chart || dbInfo.tabs[0]?.chart || '<div style="padding: 40px; text-align: center; color: var(--text-muted);"><p>Analytical chart ready.</p></div>'}
      </div>
    `;
  }

  // 5. Status Bar
  if (statusMsgEl) statusMsgEl.textContent = dbInfo.statusMessage || `Query finished successfully. ${activeTab.rows?.length || 0} rows returned.`;
  if (statusMetricsEl) statusMetricsEl.textContent = activeTab.lastExecutionMetrics || `Query duration: 0.011s | Rows: ${activeTab.rows?.length || 0}`;
}

function switchPanelView(targetTab) {
  const panels = {
    'data-grid': document.getElementById('panel-data-grid'),
    'explain-plan': document.getElementById('panel-explain-plan'),
    'er-diagram': document.getElementById('panel-er-diagram'),
    'charts': document.getElementById('panel-charts')
  };

  Object.keys(panels).forEach(key => {
    if (panels[key]) {
      if (key === targetTab) panels[key].classList.add('active');
      else panels[key].classList.remove('active');
    }
  });
}

function runMockQuery() {
  const editorPane = document.querySelector('.editor-pane');
  const loadingOverlay = document.getElementById('loading-overlay');
  const btnRunQuery = document.getElementById('btn-run-query');
  const statusMessage = document.getElementById('status-message');
  const activeTab = getActiveTab(currentDbKey);
  const dbInfo = dbData[currentDbKey];

  if (!activeTab || editorPane.classList.contains('running-query')) return;

  editorPane.classList.add('running-query');
  if (loadingOverlay) loadingOverlay.style.display = 'flex';
  if (btnRunQuery) btnRunQuery.disabled = true;
  if (statusMessage) statusMessage.textContent = `Executing ${activeTab.fileName} on ${dbInfo?.connectionName || currentDbKey}...`;

  const latency = (Math.random() * 0.02 + 0.005).toFixed(3);

  setTimeout(() => {
    editorPane.classList.remove('running-query');
    if (loadingOverlay) loadingOverlay.style.display = 'none';
    if (btnRunQuery) btnRunQuery.disabled = false;

    // Mark as executed
    activeTab.executed = true;
    const rowCount = activeTab.rows?.length || 3;
    activeTab.lastExecutionMetrics = `Query duration: ${latency}s | Rows: ${rowCount}`;

    if (dbInfo) {
      dbInfo.statusMessage = `Query finished successfully. ${rowCount} rows returned.`;
      dbInfo.statusMetrics = activeTab.lastExecutionMetrics;
    }

    // Render results across all 4 tabs
    renderResults(currentDbKey);

    const metricsEl = document.getElementById('status-metrics');
    if (metricsEl) {
      metricsEl.textContent = activeTab.lastExecutionMetrics;
      metricsEl.style.color = 'var(--accent-green)';
      setTimeout(() => { if (metricsEl) metricsEl.style.color = ''; }, 1400);
    }
  }, 650);
}

// 5. New Connection & Script Wizard Modal Handling
function bindModalEvents() {
  const modal = document.getElementById('connection-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const cancelBtn = document.getElementById('btn-modal-cancel');
  const form = document.getElementById('new-connection-form');
  const engineCards = document.querySelectorAll('.db-type-card');
  const testConnBtn = document.getElementById('btn-test-conn');
  const templateSelect = document.getElementById('conn-template-select');

  // Close handlers
  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    const resultBanner = document.getElementById('test-conn-result');
    if (resultBanner) resultBanner.style.display = 'none';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Engine selection inside modal
  engineCards.forEach(card => {
    card.addEventListener('click', () => {
      engineCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const engine = card.getAttribute('data-engine');
      updateModalFieldsForEngine(engine);
    });
  });

  // Populate initial templates
  updateModalFieldsForEngine('postgres');

  // Test connection button
  if (testConnBtn) {
    testConnBtn.addEventListener('click', () => {
      runConnectionTest();
    });
  }

  // Form submission: Create new connection & file
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleCreateConnectionSubmit();
      closeModal();
    });
  }
}

function openNewConnectionModal() {
  const modal = document.getElementById('connection-modal');
  if (!modal) return;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  updateModalFieldsForEngine('postgres');
}

function updateModalFieldsForEngine(engine) {
  const defaults = engineDefaults[engine] || engineDefaults.postgres;
  const nameInput = document.getElementById('conn-name-input');
  const portInput = document.getElementById('conn-port-input');
  const dbInput = document.getElementById('conn-database-input');
  const templateSelect = document.getElementById('conn-template-select');

  if (nameInput) nameInput.value = `custom-${engine}-db`;
  if (portInput) portInput.value = defaults.port;
  if (dbInput) dbInput.value = defaults.db;

  // Populate templates dropdown
  if (templateSelect) {
    templateSelect.innerHTML = '';
    const templates = dbTemplates[engine] || [];
    templates.forEach((tmpl) => {
      const opt = document.createElement('option');
      opt.value = tmpl.id;
      opt.textContent = `${tmpl.name}`;
      templateSelect.appendChild(opt);
    });

    // Also add a Blank Script option
    const blankOpt = document.createElement('option');
    blankOpt.value = 'blank';
    blankOpt.textContent = `Blank Query Script (${engine === 'mongodb' ? '.js' : engine === 'redis' ? '.redis' : '.sql'})`;
    templateSelect.appendChild(blankOpt);
  }
}

function runConnectionTest() {
  const testBtn = document.getElementById('btn-test-conn');
  const resultBanner = document.getElementById('test-conn-result');
  const host = document.getElementById('conn-host-input').value || 'localhost';
  const port = document.getElementById('conn-port-input').value || '5432';

  if (!testBtn || !resultBanner) return;

  testBtn.classList.add('loading');
  resultBanner.className = 'test-conn-result testing';
  resultBanner.style.display = 'flex';
  resultBanner.innerHTML = `<span>⏳ Handshaking with ${host}:${port} (SSL/TLS)...</span>`;

  setTimeout(() => {
    testBtn.classList.remove('loading');
    const pingMs = Math.floor(Math.random() * 18 + 6);
    resultBanner.className = 'test-conn-result success';
    resultBanner.innerHTML = `<span>✓ Connection verified! Latency: ${pingMs}ms (Protocol TLS 1.3 / Driver Ready)</span>`;
  }, 500);
}

function handleCreateConnectionSubmit() {
  const selectedEngineRadio = document.querySelector('input[name="db_engine"]:checked');
  const engine = selectedEngineRadio ? selectedEngineRadio.value : 'postgres';
  const connName = document.getElementById('conn-name-input').value.trim() || `my-${engine}-db`;
  const port = document.getElementById('conn-port-input').value.trim();
  const selectedTemplateId = document.getElementById('conn-template-select').value;
  const engineMeta = engineDefaults[engine] || engineDefaults.postgres;

  const newKey = `conn_${Date.now()}`;
  const templateList = dbTemplates[engine] || [];
  const selectedTemplate = templateList.find(t => t.id === selectedTemplateId) || templateList[0] || {
    id: 'blank',
    fileName: `script.${engine === 'mongodb' ? 'js' : engine === 'redis' ? 'redis' : 'sql'}`,
    code: `SELECT * FROM table LIMIT 10;`,
    headers: ['id', 'value'],
    rows: [['1', 'sample_value']],
    explainPlan: '',
    erDiagram: '',
    chart: ''
  };

  // Add to dbData store with executed: false
  dbData[newKey] = {
    engine: engine,
    connectionName: connName,
    connectionType: `${engineMeta.type}`,
    statusMessage: `Connected to ${connName}. Ready to execute.`,
    statusMetrics: `Query duration: -- | Rows: --`,
    tabs: [
      {
        id: `tab-${Date.now()}`,
        fileName: selectedTemplate.fileName,
        code: selectedTemplate.code,
        headers: selectedTemplate.headers || ['col1', 'col2'],
        rows: selectedTemplate.rows || [['1', 'data']],
        explainPlan: selectedTemplate.explainPlan || '',
        erDiagram: selectedTemplate.erDiagram || '',
        chart: selectedTemplate.chart || '',
        executed: false
      }
    ],
    activeTabId: `tab-${Date.now()}`
  };

  // Append new item to sidebar navigator
  const connectionList = document.getElementById('connection-list');
  if (connectionList) {
    const li = document.createElement('li');
    li.className = 'connection-item active';
    li.setAttribute('data-db', newKey);
    li.setAttribute('tabindex', '0');
    li.innerHTML = `
      <span class="engine-badge ${engineMeta.badgeClass}">${engineMeta.badgeText}</span>
      <div class="connection-meta">
        <span class="connection-name">${connName} <span class="badge-custom">NEW</span></span>
        <span class="connection-type">${engineMeta.type}</span>
      </div>
      <button class="conn-delete-btn" title="Remove connection">×</button>
    `;

    // Deselect other sidebar items
    document.querySelectorAll('.connection-item').forEach(i => i.classList.remove('active'));
    connectionList.appendChild(li);
    attachConnectionItemEvents(li);
  }

  // Switch to new connection
  currentDbKey = newKey;
  renderConnection(newKey);

  // Smooth scroll to client view
  const demoSection = document.getElementById('demo');
  if (demoSection) {
    demoSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// 6. Hero Badges Quick Switcher
function bindHeroBadges() {
  const heroBadgeItems = document.querySelectorAll('.db-badge-item');
  heroBadgeItems.forEach(badge => {
    badge.style.cursor = 'pointer';
    badge.addEventListener('click', () => {
      const dbKey = badge.getAttribute('data-db');
      if (dbKey && dbData[dbKey]) {
        const demoSection = document.getElementById('demo');
        if (demoSection) demoSection.scrollIntoView({ behavior: 'smooth' });

        const connItem = document.querySelector(`.connection-item[data-db="${dbKey}"]`);
        if (connItem) {
          setTimeout(() => {
            connItem.click();
            setTimeout(() => { runMockQuery(); }, 300);
          }, 400);
        }
      }
    });
  });

  // Attach event handlers to default sidebar items
  document.querySelectorAll('.connection-item').forEach(item => {
    attachConnectionItemEvents(item);
  });
}

/* ==========================================
   Dark / Light Theme Toggle Setup
   ========================================== */

function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      if (document.body.classList.contains('dark-theme')) {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
      }
    });
  }
}

/* ==========================================
   Mobile Menu Navigation Toggle
   ========================================== */

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggleBtn || !navLinks) return;
  
  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

/* ==========================================
   Scroll Reveal Animation Setup
   ========================================== */

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.fade-up-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

/* ==========================================
   DOM Ready Bootstrapper
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initClient();
  initScrollReveal();
});
