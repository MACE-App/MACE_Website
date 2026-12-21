---
sidebar_position: 1
description: Create custom compliance rules using mSCP YAML format that integrate with MACE features.
title: "Custom Rules"
hide_title: true
---
<head>
  <title>Writing Custom mSCP Compliance Rules | MACE</title>
  <meta property="og:title" content="Writing Custom mSCP Compliance Rules | MACE" />
</head>


<div className="doc-hero">
  <h1 className="doc-hero__title">Custom Rules</h1>
  <div className="doc-hero__body">
    <div className="doc-hero__figure">
      <img
        src="/img/mascots/rule-builder.webp"
        alt="MACE mascot holding a rule checklist and a wrench"
        className="doc-hero__mascot"
        width="440"
        height="440"
      />
    </div>
    <div className="doc-hero__text">
      <p className="doc-hero__lead">Create your own compliance rules using the mSCP YAML format.</p>
      <p className="doc-hero__sub">Custom rules integrate with baseline rules and work with Audit, Build, and Documentation.</p>
    </div>
  </div>
</div>

## Why Create Custom Rules?

<div className="build-option-detail">
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🏢</span>
      <strong>Organization-Specific Policies</strong>
    </div>
    <p>Enforce settings unique to your environment that aren't covered by standard baselines.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📋</span>
      <strong>Internal Standards</strong>
    </div>
    <p>Codify your security team's requirements into auditable, enforceable rules.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🔧</span>
      <strong>Third-Party Applications</strong>
    </div>
    <p>Check settings for applications not covered by mSCP baselines.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🚫</span>
      <strong>Gap Coverage</strong>
    </div>
    <p>Address controls not covered by existing NIST, CIS, or STIG baselines.</p>
  </div>
</div>

<div className="explanation-box">
  <h4>Custom Rules vs Customizing Rules</h4>
  <p><strong>Customizing Rules</strong> means modifying existing mSCP rules (change ODVs, edit scripts, adjust expected values). See <a href="/docs/compliance-editor/customizing-rules/">Customizing Rules</a>.</p>
  <p><strong>Custom Rules</strong> means creating entirely new rules that don't exist in any baseline.</p>
</div>

## Rule Builder Hub

The Rule Builder Hub provides a guided interface for creating and editing mSCP-compliant security rules. You can open it to create a new rule from scratch, or open an existing custom rule YAML file to edit it.

<div className="themed-image themed-image--large">
  <img src="/img/screenshots/rule-builder-light.webp" alt="Rule Builder Hub" className="img-light" />
  <img src="/img/screenshots/rule-builder-dark.webp" alt="Rule Builder Hub" className="img-dark" />
</div>

<div className="build-steps">
  <div className="build-step">
    <span className="build-step__number">1</span>
    <div className="build-step__content">
      <strong>Open the Rule Builder</strong>
      <span>On the main menu, click <strong>Build New Rule</strong> under Rule Builder, or <strong>Edit Existing Rule</strong> to pick a <code>.yaml</code> file to modify</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">2</span>
    <div className="build-step__content">
      <strong>Fill in Basic Information</strong>
      <span>Category, Rule ID, Title, and Discussion</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">3</span>
    <div className="build-step__content">
      <strong>Select Platforms, Benchmarks & Tags</strong>
      <span>Choose target platforms (macOS, iOS/iPadOS, visionOS), versions, Requires Supervised Mode for iOS and visionOS, compliance benchmarks, and framework tags</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">4</span>
    <div className="build-step__content">
      <strong>Configure Check & Fix Commands</strong>
      <span>Use a script template or write your own check and remediation commands</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">5</span>
    <div className="build-step__content">
      <strong>Save your rule</strong>
      <span>Save Rule is enabled once Rule ID, Title, Discussion, and at least one platform version are filled in. It opens a Save panel with <code>&lt;id&gt;.yaml</code> as the default name</span>
    </div>
  </div>
  <div className="build-step">
    <span className="build-step__number">6</span>
    <div className="build-step__content">
      <strong>Add it to a project</strong>
      <span>In the Compliance Editor, click the <strong>+ Add</strong> button above the rules list and pick the file. MACE copies it to <code>custom/rules/</code> and includes it in the baseline</span>
    </div>
  </div>
</div>

## Rule Builder Interface

<div className="build-option-detail">
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📋</span>
      <strong>Basic Information</strong>
    </div>
    <p>Define the rule's identity with Category (sets the ID prefix), Rule ID, Title, and Discussion. Required fields are clearly marked.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">💻</span>
      <strong>Platform & Benchmarks</strong>
    </div>
    <p>Select target platforms (macOS, iOS/iPadOS, visionOS), the versions mSCP currently ships (macOS 26.0 and 15.0 are preselected), an Introduced Version per platform, and compliance benchmarks. macOS supports CIS Level 1, CIS Level 2, and DISA STIG. iOS supports CIS BYOD/Enterprise levels, iOS STIG, and INDIGO. visionOS supports the visionOS STIG. References are auto-generated based on your selections.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🏷️</span>
      <strong>Tags</strong>
    </div>
    <p>Tag your rule with compliance framework identifiers so it appears in the right baseline filters. Available tag groups include NIST 800-53r5 (Low/Moderate/High/Privacy), NIST 800-171, CIS Controls v8, CNSSI-1253, CMMC Level 1 and 2, NLMAPGOV, and special tags like manual, inherent, permanent, n_a, and supervised. You can also add a Custom Tag.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📜</span>
      <strong>Check Script Templates</strong>
    </div>
    <p>The <strong>Insert Template</strong> menu offers starter templates for common check patterns: <code>defaults read</code>, <code>osascript</code>, <code>grep/awk</code>, and <code>pwpolicy</code>. Selecting a template fills in a working example you can adapt for your rule.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🔢</span>
      <strong>ODV, References, Profiles, and DDM</strong>
    </div>
    <p>Set a Recommended Value, a STIG Value, per-benchmark values, and validation min/max for the ODV. Add Custom References by category, key, and values. Pick a Payload Type for an MDM configuration profile, or a DDM declaration type, each with a Custom… option. The DDM section also handles configuration-file declarations with Service, Config File, Key, and Value.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">👁️</span>
      <strong>YAML Preview</strong>
    </div>
    <p>Live preview shows the generated YAML as you fill in fields. Copy the YAML or verify the structure before saving. Toggle it with <strong>Hide Preview</strong> and <strong>Show Preview</strong> in the toolbar.</p>
  </div>
</div>

## Where Custom Rules Live

Custom rules live in your project's `MSCP_Project_Files/custom/rules/` folder:

```
YourProject/
├── MACE_Project.mace
└── MSCP_Project_Files/
    └── custom/
        └── rules/
            ├── os_my_rule.yaml
            └── my_other_rule.yaml
```

The Rule Builder saves wherever you choose in its Save panel. The editor's **+ Add** button is what copies a rule into this folder. Keep the folder flat: MACE loads subfolders, but Delete, Show in Finder, and modification tracking expect `custom/rules/<id>.yaml`.

<div className="build-option-detail">
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📂</span>
      <strong>Same ID, Same Rule</strong>
    </div>
    <p>A custom file whose <code>id</code> matches an mSCP rule is treated as a modification of that rule, not a new one. Pick a unique ID for a genuinely new rule.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">🔄</span>
      <strong>Safe from Updates</strong>
    </div>
    <p>Custom rules are never overwritten when you update mSCP baseline rules.</p>
  </div>
  <div className="build-option-item">
    <div className="build-option-item__header">
      <span className="build-option-item__icon">📦</span>
      <strong>Portable</strong>
    </div>
    <p>Copy the custom/rules/ folder to share rules between projects or team members.</p>
  </div>
</div>

## What Custom Rules Can Do

Custom rules have the same capabilities as baseline rules:

<table className="icon-table">
  <tr><td>🔍</td><td><strong>Check commands</strong></td><td>Verify compliance with shell scripts</td></tr>
  <tr><td>🔧</td><td><strong>Fix commands</strong></td><td>Remediate non-compliant settings</td></tr>
  <tr><td>📱</td><td><strong>Configuration profiles</strong></td><td>Deploy via MDM with mobileconfig</td></tr>
  <tr><td>📲</td><td><strong>DDM declarations</strong></td><td>Use Declarative Device Management</td></tr>
  <tr><td>🔢</td><td><strong>ODV support</strong></td><td>Define organization-specific values</td></tr>
  <tr><td>🔗</td><td><strong>References</strong></td><td>Link to NIST, CIS, DISA standards</td></tr>
</table>

## Custom Rules in the UI

Custom rules are visually identified in the Compliance Editor:

<table className="icon-table">
  <tr><td>🔧</td><td><strong>Custom Rule Icon</strong></td><td>Wrench icon identifies rules you created</td></tr>
  <tr><td>+</td><td><strong>New Rule Status</strong></td><td>Plus sign shows newly created rules</td></tr>
  <tr><td>✏️</td><td><strong>Editable</strong></td><td>Edit custom rules through <strong>View Raw YAML File</strong> in the detail panel, or reopen the file in the Rule Builder. Delete Rule… removes them</td></tr>
</table>

## Compatibility

Custom rules use the standard mSCP YAML format. This means your custom rules are:

<table className="icon-table">
  <tr><td>✅</td><td><strong>Compatible with mSCP</strong></td><td>Can be used directly with the mSCP project</td></tr>
  <tr><td>✅</td><td><strong>Shareable</strong></td><td>Share with other MACE or mSCP users</td></tr>
  <tr><td>✅</td><td><strong>Version controlled</strong></td><td>Track changes with git</td></tr>
</table>

