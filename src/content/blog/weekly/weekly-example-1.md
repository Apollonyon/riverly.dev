---
title: Sample Weekly Vol.1
link: weekly-example-1
catalog: true
date: 2024-01-04 00:00:00
description: This is a sample weekly issue demonstrating how to use the weekly feature. It is suitable for publishing regularly updated series content.
tags:
  - Weekly
categories:
  - Weekly
---

This is a sample weekly issue demonstrating how to use the Weekly/Series article feature.

## About the Weekly Feature

The Weekly system is a signature feature of `astro-koharu`, suitable for publishing regularly updated series content, such as:

- Tech Newsletters
- Reading Note Series
- Study Logs
- Project Progress Updates

## Configuration

Configure this in `config/site.yaml`:

```yaml
featuredSeries:
  categoryName: Weekly     # Category Name (Must match the category in frontmatter)
  label: My Weekly         # Display Label
  fullName: My Tech Weekly
  description: Weekly description...
  cover: /img/weekly_header.webp
  enabled: true            # Set to false to disable
```
