<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>网站地图 - 梯子之家 (tizihome.cc)</title>
        <style>
          body {
            margin: 0;
            padding: 32px 20px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
            background: #eef1f7;
            color: #0f172a;
          }
          .wrap {
            max-width: 1040px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #dde3ef;
            border-radius: 14px;
            padding: 24px 28px;
            box-shadow: 0 8px 24px rgba(30, 27, 75, 0.06);
          }
          h1 {
            margin: 0 0 8px;
            font-size: 1.45rem;
            color: #1e1b4b;
          }
          p {
            margin: 0 0 18px;
            color: #475569;
            font-size: 0.92rem;
          }
          .badge {
            display: inline-block;
            background: #eef2ff;
            color: #4338ca;
            border: 1px solid #c7d2fe;
            border-radius: 999px;
            padding: 2px 10px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-left: 8px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.88rem;
          }
          th {
            text-align: left;
            background: #f4f6fb;
            color: #1e1b4b;
            padding: 10px 12px;
            border-bottom: 1px solid #dde3ef;
          }
          td {
            padding: 9px 12px;
            border-bottom: 1px solid #eef1f7;
            word-break: break-all;
          }
          tr:hover td {
            background: #f8fafc;
          }
          a {
            color: #4f46e5;
            text-decoration: none;
          }
          a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>
            梯子之家 (tizihome.cc) XML 网站地图
            <span class="badge">
              <xsl:choose>
                <xsl:when test="sitemap:sitemapindex">
                  共 <xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/> 个子地图
                </xsl:when>
                <xsl:otherwise>
                  共 <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> 个页面
                </xsl:otherwise>
              </xsl:choose>
            </span>
          </h1>
          <p>供 Google、Bing 等搜索引擎抓取的标准化 XML Sitemap。</p>

          <xsl:if test="sitemap:sitemapindex">
            <table>
              <thead>
                <tr>
                  <th>子网站地图地址 (Sitemap)</th>
                  <th>更新时间</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>

          <xsl:if test="sitemap:urlset">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>页面地址 (URL)</th>
                  <th>优先级</th>
                  <th>更新频率</th>
                  <th>最近更新</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td><xsl:value-of select="position()"/></td>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                    <td><xsl:value-of select="sitemap:priority"/></td>
                    <td><xsl:value-of select="sitemap:changefreq"/></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
