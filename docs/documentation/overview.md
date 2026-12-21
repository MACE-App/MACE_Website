---
sidebar_position: 1
description: Generate professional compliance documentation in PDF, HTML, Markdown, AsciiDoc, XLSX, CSV, or JSON format with custom branding.
title: "Documentation"
hide_title: true
---
<head>
  <title>Generate macOS Security Compliance Documentation | MACE</title>
  <meta property="og:title" content="Generate macOS Security Compliance Documentation | MACE" />
</head>


<div className="doc-hero">
  <h1 className="doc-hero__title">Documentation</h1>
  <div className="doc-hero__body">
    <div className="doc-hero__figure">
      <img
        src="/img/mascots/docs-writing.webp"
        alt="MACE mascot writing on a clipboard"
        className="doc-hero__mascot"
        width="440"
        height="440"
      />
    </div>
    <div className="doc-hero__text">
      <p className="doc-hero__lead">Generate professional compliance documentation in seven formats, with a live preview.</p>
      <p className="doc-hero__sub">Create guides for auditors, technical teams, or management with customizable content and branding.</p>
    </div>
  </div>
</div>

<div className="themed-image themed-image--large">
  <img src="/img/screenshots/documentation-light.webp" alt="MACE Documentation" className="img-light" />
  <img src="/img/screenshots/documentation-dark.webp" alt="MACE Documentation" className="img-dark" />
</div>

## What Does Documentation Do?

Documentation generates comprehensive guides from your compliance baseline. Instead of manually writing documentation, MACE creates professional documents that include rule details, remediation steps, configuration profiles, and compliance references.

<div className="explanation-box">
  <h4>Documentation vs Build vs Audit</h4>
  <p><strong>Build</strong> creates deployable files (scripts, profiles, DDM) for your MDM.</p>
  <p><strong>Audit</strong> checks a Mac's current compliance status.</p>
  <p><strong>Documentation</strong> creates human-readable guides explaining your compliance requirements.</p>
</div>

## Output Formats

<div className="output-types-grid">
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">📄</span>
      <h3>PDF</h3>
    </div>
    <p>Professional document format. Ideal for sharing with auditors, printing for meetings, or archiving compliance documentation. Always US Letter, with page numbers, a clickable table of contents, and sidebar bookmarks. Pick a Light or Dark color scheme, or Both to get two files.</p>
  </div>
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">🌐</span>
      <h3>HTML</h3>
    </div>
    <p>Web-based format. Opens in any browser, easy to share via email, and works well for internal team reference. Self-contained single file with all styles and the logo embedded. By default it follows the reader's light or dark system setting.</p>
  </div>
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">📊</span>
      <h3>XLSX</h3>
    </div>
    <p>Excel workbook with a Compliance Rules sheet and an Info sheet, auto-filters, frozen panes, and optional row colors by rule status. Best for compliance teams who need to sort, filter, and work with rule data in a spreadsheet.</p>
  </div>
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">📝</span>
      <h3>Markdown</h3>
    </div>
    <p>Lightweight text format that renders on GitHub, wikis, and most editors. Best for version-controlled documentation or internal knowledge bases.</p>
  </div>
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">📑</span>
      <h3>AsciiDoc</h3>
    </div>
    <p>Structured authoring format popular for technical documentation and publishing toolchains. Converts cleanly to other formats and works well in docs-as-code workflows.</p>
  </div>
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">📊</span>
      <h3>CSV</h3>
    </div>
    <p>Spreadsheet-friendly export of rule data. Import into Excel, Google Sheets, or Numbers for custom filtering, sorting, and analysis.</p>
  </div>
  <div className="output-type-card">
    <div className="output-type-card__header">
      <span className="output-type-card__icon">🧩</span>
      <h3>JSON</h3>
    </div>
    <p>Structured data format for automation and integrations. Feed rule content into custom tooling, dashboards, or other systems.</p>
  </div>
</div>

:::tip[Live Preview]
The Documentation Builder includes a live preview. Switch formats with the tabs at the top, toggle content and structure options in the sidebar, and the preview updates in real time — what you see is what you generate. Use **Show Raw** to inspect the underlying output.
:::

## Document Types

MACE offers six pre-configured document types, each designed for a different audience:

<div className="engine-comparison">
  <div className="engine-card">
    <div className="engine-card__header">
      <span className="engine-card__icon">📚</span>
      <h3>Full Report</h3>
    </div>
    <p>Everything enabled — the most comprehensive option.</p>
    <ul>
      <li>All rule content and discussions</li>
      <li>Check and fix commands</li>
      <li>Configuration profiles and DDM info</li>
      <li>Framework references and appendices</li>
      <li>Complete structure (ToC, glossary, quick reference)</li>
    </ul>
  </div>
  <div className="engine-card">
    <div className="engine-card__header">
      <span className="engine-card__icon">📋</span>
      <h3>Compliance Guide</h3>
    </div>
    <p>Policy-focused documentation for compliance teams and auditors.</p>
    <ul>
      <li>Rule discussions and rationale</li>
      <li>Fix commands and remediation steps</li>
      <li>Configuration profiles and DDM info</li>
      <li>Compliance framework references</li>
      <li>Section summaries with statistics</li>
    </ul>
  </div>
  <div className="engine-card">
    <div className="engine-card__header">
      <span className="engine-card__icon">🔧</span>
      <h3>Technical Reference</h3>
    </div>
    <p>Implementation-focused for IT administrators.</p>
    <ul>
      <li>Check and fix commands</li>
      <li>Configuration profile payloads</li>
      <li>DDM declaration details</li>
      <li>Technical implementation notes</li>
      <li>Command-focused format</li>
    </ul>
  </div>
  <div className="engine-card">
    <div className="engine-card__header">
      <span className="engine-card__icon">🔧</span>
      <h3>Remediation Guide</h3>
    </div>
    <p>Fix-focused guide for hands-on remediation.</p>
    <ul>
      <li>Remediation steps for each rule</li>
      <li>Fix commands and verification commands</li>
      <li>Minimal background — action-oriented</li>
      <li>Ideal for working through non-compliant settings</li>
    </ul>
  </div>
  <div className="engine-card">
    <div className="engine-card__header">
      <span className="engine-card__icon">✅</span>
      <h3>Audit Report</h3>
    </div>
    <p>Audit trail for evidence and assessments.</p>
    <ul>
      <li>Rule status and justifications</li>
      <li>Compliance framework mapping</li>
      <li>Suitable as an audit record</li>
      <li>Documents what was checked and the outcome</li>
    </ul>
  </div>
  <div className="engine-card">
    <div className="engine-card__header">
      <span className="engine-card__icon">📊</span>
      <h3>Executive Summary</h3>
    </div>
    <p>High-level overview for management.</p>
    <ul>
      <li>Compliance scope and coverage</li>
      <li>Key statistics and metrics</li>
      <li>Minimal technical details</li>
      <li>Stakeholder-friendly format</li>
      <li>Quick overview of requirements</li>
    </ul>
  </div>
</div>

## Generating Documentation

<div className="build-steps">
  <div className="build-step">
    <span className="build-step__number">1</span>
    <div className="build-step__content">
      <strong>Open your project</strong>
      <span>Load a compliance project with your selected baseline and rules</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">2</span>
    <div className="build-step__content">
      <strong>Click Documentation</strong>
      <span>Use the Documentation button in the editor's bottom bar</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">3</span>
    <div className="build-step__content">
      <strong>Select engine</strong>
      <span>In the Select Engine sheet, M.A.C.E. Docs is preselected. mSCP Docs runs the original Python scripts</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">4</span>
    <div className="build-step__content">
      <strong>Choose document type</strong>
      <span>Pick one of the six types: Full Report, Compliance Guide, Technical Reference, Remediation Guide, Audit Report, or Executive Summary. Each applies its own preset</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">5</span>
    <div className="build-step__content">
      <strong>Preview a format</strong>
      <span>Switch between the HTML, PDF, Markdown, AsciiDoc, XLSX, CSV, and JSON tabs. The preview offers light and dark modes, zoom, search, and a raw view for text formats</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">6</span>
    <div className="build-step__content">
      <strong>Configure options</strong>
      <span>Customize content, structure, branding, and format options. Check <strong>Remember for Build Output</strong> to have builds generate documentation automatically</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">7</span>
    <div className="build-step__content">
      <strong>Click Generate</strong>
      <span>Pick a single format from the Generate menu, or <strong>Generate All Formats…</strong> to write all seven into one folder. The save panel starts in Downloads</span>
    </div>
  </div>
</div>

## Documentation Engines

<div className="engine-comparison">
  <div className="engine-card">
    <div className="engine-card__header">
      <img src="/img/engine-mscp.webp" alt="mSCP" className="engine-card__icon-img" />
      <h3>mSCP Documentation Engine</h3>
    </div>
    <p>Runs <code>mscp.py guidance</code> with default options. Output lands in <code>MSCP_Project_Files/build/</code> and overwrites earlier runs.</p>
    <ul>
      <li>Optional Markdown and Excel output</li>
      <li>Logo from the project's <code>logo.png</code></li>
      <li>Generate All Artifacts and custom flags under Advanced</li>
    </ul>
    <span className="engine-card__tag">Official Scripts</span>
  </div>
  <div className="engine-card engine-card--primary">
    <div className="engine-card__header">
      <img src="/img/engine-mace.webp" alt="M.A.C.E." className="engine-card__icon-img" />
      <h3>M.A.C.E. Documentation Engine</h3>
    </div>
    <p>The recommended engine. Fast, full-featured, and built into MACE.</p>
    <ul>
      <li>PDF, HTML, Markdown, AsciiDoc, XLSX, CSV, and JSON output</li>
      <li>Clickable table of contents</li>
      <li>Custom branding and colors</li>
      <li>All content options available</li>
    </ul>
    <span className="engine-card__tag">Fast &amp; Customizable</span>
  </div>
</div>

## What's in the Document?

A generated document includes multiple sections organized for easy reference:

<div className="build-option-detail">
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📖</span>
      <strong>Cover Page</strong>
    </div>
    <p>Logo, title, subtitle, platform and version, date, and author line. Every piece can be turned off or edited under Branding.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📑</span>
      <strong>Table of Contents</strong>
    </div>
    <p>Clickable navigation to all sections. Optional detailed view with numbered sections and all rules listed.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📋</span>
      <strong>Foreword & Scope</strong>
    </div>
    <p>Introduction explaining what platform and compliance framework the document covers.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📊</span>
      <strong>Section Summaries</strong>
    </div>
    <p>Statistics for each section showing total rules, configurable rules, manual rules, and more.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📝</span>
      <strong>Rule Details</strong>
    </div>
    <p>Each rule with its ID, title, discussion, commands, profiles, and references. The core content of the document.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🔍</span>
      <strong>Quick Reference Table</strong>
    </div>
    <p>Appendix table listing all rules at a glance for quick lookup.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📚</span>
      <strong>Glossary & Acronyms</strong>
    </div>
    <p>Definitions of technical terms and abbreviations used in the document.</p>
  </div>
</div>
