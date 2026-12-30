---
layout: scholar
title: Sitemap
permalink: /sitemap/
sitemap: false
---
# Sitemap

{% for item in site.data.navigation.main %}
- [{{ item.title }}]({{ item.url | relative_url }})
{% endfor %}

## Paper archives

{% for paper in site.publications reversed %}
- [{{ paper.title }}]({{ paper.url | relative_url }})
{% endfor %}
