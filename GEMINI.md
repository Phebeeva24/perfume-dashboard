# GEMINI.md

## Project Overview

Build a premium enterprise dashboard for **PERFUME**, a global business specializing in:

* Customized Perfumes
* Customized Scented Candles
* Scented Artificial Flowers

The business sells worldwide and requires a modern management platform that provides complete operational visibility across customers, inventory, orders, finances, and international sales.

---

# Business Information

## Business Name

**PERFUME**

## Business Description

PERFUME is a global fragrance brand specializing in customized perfumes, customized scented candles, and scented artificial flowers. The company serves customers worldwide and requires a centralized platform to manage customers, products, inventory, orders, financial performance, and country-wise sales analytics.

---

# Dashboard Objectives

Create a premium, enterprise-grade dashboard that enables management to:

1. Manage customers globally
2. Manage inventory across all products
3. Track and process orders
4. Monitor finances and profitability
5. Analyze country-wise sales performance
6. Gain real-time operational insights
7. Scale globally with multi-currency support
8. Deliver a luxury brand experience

---

# Target Users

## Super Admin

Full access to all modules and settings.

### Permissions

* Manage users
* Manage products
* Manage inventory
* Manage finances
* Access all reports
* Configure system settings

---

## Operations Manager

### Permissions

* Manage orders
* Manage inventory
* View customer data
* Generate reports

---

## Finance Manager

### Permissions

* View revenue
* Track expenses
* Monitor profits
* Export financial reports

---

## Customer Support Team

### Permissions

* View customers
* Manage customer communications
* View order history
* Track shipping status

---

# Core Modules

## 1. Executive Dashboard

### KPI Cards

Display:

* Total Revenue
* Total Orders
* Active Customers
* Inventory Value
* Gross Profit
* Average Order Value
* Monthly Growth Rate
* Countries Served

### Visualizations

* Revenue Trend
* Sales by Country
* Top Selling Products
* Order Status Breakdown
* Inventory Health Score
* Customer Growth Trend

---

## 2. Customer Management

### Features

#### Customer Directory

Fields:

* Customer ID
* Name
* Email
* Phone
* Country
* Registration Date
* Lifetime Value
* Total Orders
* Status

#### Customer Profiles

Show:

* Personal Information
* Order History
* Favorite Products
* Purchase Frequency
* Customer Notes
* Communication History

#### Customer Segmentation

Segments:

* VIP Customers
* Repeat Customers
* New Customers
* High Value Customers
* Inactive Customers

#### Customer Analytics

Metrics:

* Lifetime Value
* Repeat Purchase Rate
* Customer Retention
* Customer Growth

---

## 3. Inventory Management

### Product Categories

#### Customized Perfumes

Track:

* SKU
* Fragrance Type
* Bottle Size
* Stock Quantity
* Cost Price
* Selling Price

#### Customized Scented Candles

Track:

* SKU
* Fragrance Type
* Wax Type
* Stock Quantity
* Cost Price
* Selling Price

#### Scented Artificial Flowers

Track:

* SKU
* Flower Type
* Fragrance Type
* Stock Quantity
* Cost Price
* Selling Price

### Inventory Features

* Real-Time Inventory Tracking
* Low Stock Alerts
* Reorder Recommendations
* Inventory Valuation
* Stock Movement History
* Supplier Tracking

---

## 4. Order Management

### Order Dashboard

Track:

* New Orders
* Processing Orders
* Shipped Orders
* Delivered Orders
* Cancelled Orders

### Order Details

Fields:

* Order ID
* Customer
* Country
* Currency
* Products
* Quantity
* Total Value
* Payment Status
* Shipping Status
* Order Date

### Features

* Advanced Filtering
* Bulk Actions
* Shipment Tracking
* Invoice Generation
* Export Orders

---

## 5. Finance Management

### Revenue Analytics

Track:

* Daily Revenue
* Weekly Revenue
* Monthly Revenue
* Annual Revenue

### Expense Tracking

Categories:

* Inventory Costs
* Shipping Costs
* Marketing Costs
* Operational Costs
* Staff Costs

### Profitability Dashboard

Display:

* Gross Profit
* Net Profit
* Profit Margin
* Revenue vs Expenses

### Financial Reports

Generate:

* Profit & Loss
* Revenue Reports
* Expense Reports
* Tax Reports
* Export to PDF and Excel

---

## 6. Country-Wise Order Analytics

### Global Sales Map

Interactive world map displaying:

* Orders by Country
* Revenue by Country
* Customer Count by Country

### Country Dashboard

Metrics:

* Revenue
* Orders
* Average Order Value
* Customer Count
* Growth Rate

### Top Countries

Display rankings based on:

* Revenue
* Orders
* Customers

---

# Additional Enterprise Features

## Notifications Center

Real-time notifications for:

* New Orders
* Low Stock
* Failed Payments
* Shipping Delays
* Revenue Milestones

---

## Search System

Global Search across:

* Customers
* Products
* Orders
* Invoices

---

## Export Center

Export:

* CSV
* Excel
* PDF

---

## Audit Logs

Track:

* User Actions
* Inventory Changes
* Order Updates
* Financial Changes

---

# Design System

## Design Style

Blend of:

* Google Material Design 3
* Glassmorphism
* Modern Luxury Dashboard
* Premium Enterprise SaaS

---

## Color Palette

### Primary

* #A594F9

### Secondary

* #CDC1FF

### Accent

* #E5D9F2

### Soft Background

* #F5EFFF

### Surface

* #FFFFFF

### Dark Background

* #000000

### Success

* #22C55E

### Warning

* #F59E0B

### Error

* #EF4444

---

## Typography

### Headlines

Font:

**Grifter Bold**

Usage:

* Dashboard Titles
* KPI Headers
* Section Titles

### Body

Font:

**Satoshi Variable**

Usage:

* Tables
* Forms
* Descriptions
* Analytics

---

## UI Components

### Glass Cards

Properties:

* Backdrop Blur
* Soft Transparency
* Layered Shadows
* Rounded Corners

### Charts

Style:

* Smooth Curves
* Elegant Animations
* Interactive Tooltips

### Tables

Features:

* Sorting
* Filtering
* Pagination
* Sticky Headers

### Navigation

Left Sidebar:

* Collapsible
* Icon Based
* Smooth Animations

Top Bar:

* Search
* Notifications
* User Profile
* Theme Toggle

---

# Dashboard Pages

## Dashboard

Executive overview.

## Customers

Customer management.

## Inventory

Inventory tracking.

## Orders

Order management.

## Finance

Financial management.

## Analytics

Business intelligence.

## Country Sales

Country-wise performance.

## Reports

Exportable reports.

## Settings

System settings.

---

# Recommended Technology Stack

## Frontend

* Next.js 15
* React 19
* TypeScript
* Tailwind CSS 4
* ShadCN UI
* Framer Motion
* Material UI Components
* Recharts
* React Query

---

## Backend

* NestJS
* TypeScript
* REST API
* GraphQL Gateway

---

## Database

* PostgreSQL

---

## ORM

* Prisma

---

## Authentication

* Auth.js
* JWT
* Role-Based Access Control

---

## File Storage

* AWS S3

---

## Analytics

* Apache Superset Integration
* Custom BI Layer

---

## Infrastructure

* Docker
* Kubernetes
* Vercel (Frontend)
* AWS (Backend)
* CloudFront CDN

---

## Monitoring

* Sentry
* Grafana
* Prometheus

---

# Performance Requirements

* Mobile Responsive
* Tablet Responsive
* Desktop Optimized
* Page Load Under 2 Seconds
* Real-Time Updates
* Enterprise Security Standards

---

# Security Requirements

* Role-Based Access Control
* Audit Logging
* Data Encryption
* Secure API Access
* Session Management
* Multi-Factor Authentication Ready

---

# AI Features

Implement AI-powered insights:

* Revenue Forecasting
* Demand Forecasting
* Inventory Replenishment Suggestions
* Customer Segmentation Recommendations
* Product Performance Predictions
* Automated Business Insights

---

# Final Goal

Build a luxury, modern, enterprise-grade global management dashboard for PERFUME that combines operational efficiency, advanced analytics, beautiful glassmorphism visuals, Material Design principles, and scalable architecture capable of supporting worldwide perfume, scented candle, and scented artificial flower sales.
