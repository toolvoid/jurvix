---
title: "Parrot checks if a passing test can catch a broken rule"
date: 2026-12-27T14:33:07.426Z
updated: 2026-12-28T12:29:46+05:30
summary: "Parrot 0.7.0 looks at changes in a pull request. A five-line local example shows why two green tests can still miss an error at a boundary."
category: tools
image: /images/parrot-diff-mutation-testing-cover-v2.webp
imageAlt: "Two passing test tokens sit beside a magnified altered block in an abstract code ribbon."
draft: false
---

A programmer changes a discount so customers can use it from ₹100 onwards. Both tests in the project pass. Would either of them notice if the developer accidentally excluded everyone spending exactly ₹100?

*Original cover illustration by Jurvix.*

[Parrot](https://github.com/ghassan-gaidi/parrot), a tool for reviewing changes to automated tests, looks for holes like this. The [December 26, 2026 commit log](https://github.com/ghassan-gaidi/parrot/commits/main/) records version 0.7.0, which adds an evaluation on real pull requests and fixes how the tool reads code. Work on the documentation continued on December 27.

## Why would anyone deliberately break working code?

Parrot can read a proposed edit as a tree of instructions. This lets it spot a suspicious pattern such as an expected answer that depends on the very function being tested. That first check examines the structure of the test.

A second check changes the program temporarily and runs the tests. Developers call the changed copy a mutant. When a test fails because of the change, you know it could detect the difference. A change that slips through deserves investigation.

![A discount at 100. Input 25: both refuse. Input 75: both refuse. Input 100: results differ](/images/parrot-diff-mutation-testing-guide.svg)

*Jurvix diagram based on Parrot repository.*

## A boundary check we ran locally

Jurvix used a short Node.js script to compare two versions of a fictional shop rule. One used `amount >= 100` and the other used `amount > 100`. We checked whether our chosen inputs produced different answers.

- With 25 and 75, neither result changed.
- Adding 100 produced one disagreement. The first rule accepted the customer and the second refused.

This was a local check of the two conditions. We didn’t install Parrot or run it against a third-party repository.

## Does every surviving change need a new test?

Consider a shop that only accepts order totals above ₹200. In that shop the ₹100 case can never reach checkout. A developer could explain that restriction rather than adding a test for a purchase the app rejects earlier.

The [runner documentation](https://github.com/ghassan-gaidi/parrot/blob/main/docs/ARCHITECTURE.md) lists Vitest and Jest for JavaScript and TypeScript, pytest for Python and cargo test for Rust. The project uses the [MIT licence](https://github.com/ghassan-gaidi/parrot/blob/main/LICENSE). Its [published study](https://github.com/ghassan-gaidi/parrot/blob/main/docs/SEEDED_STUDY.md) describes how the author evaluated findings. Check the version used in that study before comparing it with the December update.

## What a surviving mutation can and cannot prove

<figure class="section-figure">
  <img src="/images/parrot-diff-mutation-testing-explainer-v2.svg" alt="Two hypothetical delivery fee objects with numeric values 10 and 0 both contain a fee field. A test checking only the field passes both; a test checking the expected value catches the changed result." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Fictional values show why a property assertion can detect an error that a structural assertion misses. - Jurvix illustration.</figcaption>
</figure>

A test suite can execute a line of code without checking the right property. Suppose a shop calculates the delivery charge and a test only checks that the returned object contains a field named fee. Returning the wrong amount still satisfies that assertion. A mutation that changes the amount can expose the missing check.

There are other explanations for a surviving mutation. Two expressions may be equivalent over the inputs an application permits, or a test runner may not exercise the file targeted by the tool. Reviewers need to inspect the surviving change before treating it as a bug.

Parrot's focus on changes in a pull request also has a practical trade-off: a smaller review scope can make this analysis more manageable in a large repository, but an unchanged test elsewhere can still be weak. The [project repository](https://github.com/ghassan-gaidi/parrot) includes case studies covering Rust, Python and TypeScript pull requests. The strongest reason to evaluate it is whether its findings lead to worthwhile assertions in a team's real tests. The simple comparison above demonstrates the underlying principle, not the tool's detection rate.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Parrot repository](https://github.com/ghassan-gaidi/parrot)
- [December 26 release commit](https://github.com/ghassan-gaidi/parrot/commits/main/)
- [Author’s seeded evaluation](https://github.com/ghassan-gaidi/parrot/blob/main/docs/SEEDED_STUDY.md)
- [How the runner works](https://github.com/ghassan-gaidi/parrot/blob/main/docs/ARCHITECTURE.md)
- [MIT licence](https://github.com/ghassan-gaidi/parrot/blob/main/LICENSE)
