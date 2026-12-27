document.addEventListener("DOMContentLoaded", () => {
  const navHTML = `
    <style>
      .mm-navbar {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 30px;
        background: #000000;
        width: 100%;
        box-sizing: border-box;
        z-index: 1000;
      }
      .mm-hamburger {
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 6px;
        color: #ffffff;
        font-size: 24px;
        line-height: 1;
        padding: 6px 12px;
        cursor: pointer;
      }
      .mm-hamburger:hover {
        background: rgba(255, 255, 255, 0.15);
      }
      .mm-nav-menu {
        display: none;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: #0a0a0a;
        border-top: 1px solid #222222;
        border-bottom: 1px solid #333333;
        list-style: none;
        margin: 0;
        padding: 0;
        z-index: 1001;
      }
      .mm-nav-menu.open {
        display: flex;
      }
      .mm-nav-menu li {
        list-style: none;
        border-bottom: 1px solid #1a1a1a;
      }
      .mm-nav-menu a {
        display: block;
        color: #ffffff;
        font-weight: bold;
        text-decoration: none;
        font-size: 18px;
        padding: 14px 30px;
      }
      .mm-nav-menu a:hover {
        background: #1f1f1f;
        text-decoration: underline;
      }
    </style>
    <div class="mm-navbar">
      <a href="/index.html"><img src="/logo.png" alt="MacroMag OS" height="40"></a>
      <button class="mm-hamburger" id="mm-menu-toggle" aria-label="Menu" aria-expanded="false">&#9776;</button>
      <ul class="mm-nav-menu" id="mm-nav-menu">
        <li><a href="/ask.html">Overview</a></li>
        <li><a href="/about.html">Wiki</a></li>
        <li><a href="/howdownload.html">Download</a></li>
        <li><a href="/certification.html">Certification</a></li>
        <li><a href="/contact.html">Contact</a></li>
        <li><a href="/help.html">Help</a></li>
         <li><a href="/update.html">System Updates</a></li>
          <li><a href="/new.html">Documentation</a></li>
      </ul>
    </div>
  `;

  const target = document.querySelector("header") || document.querySelector("nav");
  if (target) {
    target.outerHTML = "<header>" + navHTML + "</header>";
  } else {
    document.body.insertAdjacentHTML("afterbegin", "<header>" + navHTML + "</header>");
  }

  const toggleBtn = document.getElementById("mm-menu-toggle");
  const navMenu = document.getElementById("mm-nav-menu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        navMenu.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
});

/* MacroMag Foundation - script.js */
(function () {
  'use strict';

  /* ---------- application form (opens the visitor's mail app) ---------- */
  var applyForm = document.getElementById('applyForm');
  if (applyForm) {
    var msg = document.getElementById('formMsg');
    applyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = applyForm.elements;
      var name = f.name.value.trim();
      var email = f.email.value.trim();
      msg.className = 'form-msg';
      if (!name || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        msg.textContent = 'Please enter your name and a valid e-mail address.';
        return;
      }
      var cert = applyForm.querySelector('input[name="cert"]:checked');
      var lines = [
        'Name and surname: ' + name,
        'Region: ' + f.region.value.trim(),
        'E-mail: ' + email,
        'Education level: ' + f.education.value.trim(),
        'English level: ' + f.english.value.trim(),
        'Date of birth: ' + f.dob.value,
        'Work place type: ' + f.work.value.trim(),
        'MacroMag Fundamentals Certificate: ' + (cert ? cert.value : ''),
        '',
        'Bio:',
        f.bio.value.trim()
      ];
      var href = 'mailto:macromagfoundation@gmail.com' +
        '?subject=' + encodeURIComponent('Job application - ' + name) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      msg.className = 'form-msg ok';
      msg.textContent = 'Opening your mail app - press send there to finish.';
      window.location.href = href;
    });
  }

  /* ---------- docs: articles + comments (localStorage, per browser) ---------- */
  var list = document.getElementById('articles');
  var form = document.getElementById('articleForm');
  if (list && form) {
    var KEY = 'macromag.articles.v1';
    var amsg = document.getElementById('articleMsg');

    function load() {
      try { return JSON.parse(localStorage.getItem(KEY)) || []; }
      catch (err) { return []; }
    }
    function save(data) {
      try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
      catch (err) { return false; }
    }
    function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined) n.textContent = text; /* textContent = no HTML injection */
      return n;
    }
    function fmt(ts) { return new Date(ts).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }); }

    function render() {
      var data = load();
      list.textContent = '';
      if (!data.length) {
        list.appendChild(el('p', 'empty', 'No articles yet. Be the first to add one above.'));
        return;
      }
      data.slice().reverse().forEach(function (a) {
        var box = el('article', 'article');
        var del = el('button', 'del', 'Delete');
        del.type = 'button';
        del.addEventListener('click', function () {
          if (!confirm('Delete this article from your browser?')) return;
          save(load().filter(function (x) { return x.id !== a.id; }));
          render();
        });
        box.appendChild(del);
        box.appendChild(el('h3', '', a.title));
        box.appendChild(el('p', 'by', 'by ' + a.author + ' \u00b7 ' + fmt(a.date)));
        box.appendChild(el('p', 'body', a.desc));

        var cs = el('div', 'comments');
        cs.appendChild(el('strong', '', 'Comments (' + a.comments.length + ')'));
        a.comments.forEach(function (c) {
          var cm = el('div', 'comment');
          var b = el('b', '', c.author);
          var t = el('time', '', fmt(c.date));
          cm.appendChild(b); cm.appendChild(t);
          cm.appendChild(el('div', '', c.text));
          cs.appendChild(cm);
        });

        var cf = el('form', 'cform');
        var ca = el('input'); ca.type = 'text'; ca.placeholder = 'Your name'; ca.maxLength = 60; ca.required = true;
        ca.setAttribute('aria-label', 'Your name');
        var ct = el('textarea'); ct.placeholder = 'Write a comment...'; ct.rows = 3; ct.maxLength = 1500; ct.required = true;
        ct.setAttribute('aria-label', 'Comment');
        var cb = el('button', '', 'Add comment'); cb.type = 'submit';
        cf.appendChild(ca); cf.appendChild(ct); cf.appendChild(cb);
        cf.addEventListener('submit', function (e) {
          e.preventDefault();
          var author = ca.value.trim(), text = ct.value.trim();
          if (!author || !text) return;
          var all = load();
          var target = all.filter(function (x) { return x.id === a.id; })[0];
          if (!target) return;
          target.comments.push({ author: author, text: text, date: Date.now() });
          save(all);
          render();
        });
        cs.appendChild(cf);
        box.appendChild(cs);
        list.appendChild(box);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var title = document.getElementById('a-title').value.trim();
      var author = document.getElementById('a-author').value.trim();
      var desc = document.getElementById('a-desc').value.trim();
      amsg.className = 'form-msg';
      if (!title || !author || !desc) {
        amsg.textContent = 'Please fill in the title, author name and description.';
        return;
      }
      var data = load();
      data.push({ id: uid(), title: title, author: author, desc: desc, date: Date.now(), comments: [] });
      if (!save(data)) {
        amsg.textContent = 'Could not save - your browser blocks local storage.';
        return;
      }
      form.reset();
      amsg.className = 'form-msg ok';
      amsg.textContent = 'Article published.';
      render();
    });

    render();
  }
})();
