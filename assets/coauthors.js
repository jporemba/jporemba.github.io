// Co-author homepages: one line per person.
//
// To change a link, edit it here; every paper picks it up.
// To link a new co-author, add a line here, then in publications.html write
//   <a data-coauthor="key">Initials. Surname</a>
// using the same key. A name with no line here stays plain text.

const COAUTHORS = {
  "aleman-espinosa": "https://dalemanespinosa.github.io",
  "chekuri":         "https://chekuri.cs.illinois.edu/",
  "day":             "https://cs.uwaterloo.ca/~nday/",
  "kumar":           "https://nikhilkumar4.github.io/",
  "shepherd":        "https://bshepherd.ca",
};

document.querySelectorAll('[data-coauthor]').forEach(function (el) {
  const url = COAUTHORS[el.dataset.coauthor];
  if (url) el.href = url;
});
