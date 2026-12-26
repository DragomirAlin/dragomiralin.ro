---
layout: page
title: Topics
description: All articles, grouped by topic.
permalink: /categories
---
{% assign topics = site.categories | sort %}
{% for topic in topics %}
<section class="topic">
<h2 id="{{ topic[0] | replace: ' ', '-' }}">{{ topic[0] }}</h2>
<ul class="post-list">{% for post in topic[1] %}{% include post-row.html post=post %}{% endfor %}</ul>
</section>
{% endfor %}
