import { LucideIcon, HardDrive, Monitor, Server, Cloud, Shield, Network, HeadphonesIcon, HelpCircle, Wrench, RefreshCw, Cpu, Database, Laptop, Lock, ShieldCheck, Zap } from 'lucide-react';

export type ServiceFeature = {
  title: string;
  items: string[];
};

export type ServiceData = {
  id: string;
  slug: string;
  heroHeading: {
    start: string;
    highlight: string;
    end: string;
    highlight2?: string;
  };
  heroDescription: string;
  heroVideo?: string;
  overviewImage?: string;
  overviewHeading?: string;
  overviewSubtitle?: string;
  overviewText: string[];
  whatWeProvideHeading?: string;
  whatWeProvide: ServiceFeature[];
  midSectionContent?: {
    title: string;
    subtitle?: string;
    description?: string;
    footer: string;
  };
  bottomSectionContent?: {
    enabled: boolean;
    title?: string;
    subtitle?: string;
    steps?: {
      number: string;
      title: string;
      description: string;
      icon?: string;
      image?: string;
    }[];
  };
  benefitsHeading?: string;
  benefitsVideo?: string;
  benefits: string[];
  whoWeServeHeading?: string;
  faq?: { question: string, answer: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  ctaButton2?: string;
  ctaSupportingText?: string;
  featureListSection?: {
    title: string;
    subtitle?: string;
    features: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  featureListSection2?: {
    title: string;
    subtitle?: string;
    features: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  detailedBenefits?: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
    }[];
  };
};

export const servicesData: Record<string, ServiceData> = {
  "hardware-support": {
    id: "hardware-support",
    slug: "hardware-support",
    heroHeading: {
      start: "Reliable Hardware Support\nThat Keeps Your\n",
      highlight: "",
      end: "",
      highlight2: "Business Running"
    },
    heroDescription: "From desktops and laptops to servers, printers, and network equipment, our hardware support services help businesses maintain reliable, high-performing IT infrastructure. We diagnose hardware issues, resolve failures, manage devices, and provide ongoing support to reduce downtime and keep your teams productive.",
    heroVideo: "/videos/Modern_IT_hardware_workspace_setup_20260918152724.mp4",
    overviewImage: "/images/overview-hardware.png",
    overviewText: [
      "Hardware problems can bring business operations to a standstill. A failed workstation, malfunctioning printer, damaged server, or network device can prevent employees from doing their jobs and create unnecessary operational costs.",
      "Our Hardware Support Services provide businesses with dependable technical assistance for their complete IT hardware environment. Whether you need help troubleshooting an existing device, replacing faulty components, setting up new equipment, or maintaining your infrastructure, our team helps keep your technology reliable and operational."
    ],
    whatWeProvideHeading: "Everything Your *IT Hardware* Needs to *Perform*",
    benefitsHeading: "How Our *Hardware Support* Helps Your Business Perform Better",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Desktop & Laptop Support",
        items: [
          "Hardware diagnostics and troubleshooting",
          "Performance-related issues",
          "Component replacement",
          "RAM and storage upgrades",
          "Operating device setup",
          "Peripheral configuration",
          "Hardware optimization"
        ]
      },
      {
        title: "Server Hardware Support",
        items: [
          "Server troubleshooting",
          "Hardware diagnostics",
          "Component replacement",
          "Storage management",
          "Server maintenance",
          "Performance monitoring",
          "Hardware lifecycle management"
        ]
      },
      {
        title: "Peripheral Support",
        items: [
          "Printers & Scanners",
          "Monitors",
          "Keyboards and mice",
          "UPS systems",
          "External storage",
          "Other business peripherals"
        ]
      },
      {
        title: "Installation & Setup",
        items: [
          "New device deployment",
          "Workstation setup",
          "Server installation",
          "Peripheral configuration",
          "Network equipment installation",
          "Device configuration"
        ]
      }
    ],
    featureListSection: {
      title: "How *Hardware Support* Helps Your Business",
      subtitle: "Keep Your Technology Reliable, Fast & Ready for Work\n\nYour employees rely on computers, monitors, printers, servers, networking equipment, and other hardware to get their work done every day. When equipment fails or starts performing poorly, even a small hardware problem can quickly affect productivity.\n\nOur Hardware Support Services help businesses keep their equipment reliable and operational through troubleshooting, repairs, maintenance, upgrades, and practical hardware recommendations. We focus on resolving problems efficiently while helping you make informed decisions about when to repair, upgrade, or replace equipment.",
      features: [
        {
          number: "01",
          title: "Reduce Hardware Downtime",
          description: "Get Faulty Equipment Back Into Operation Faster\n\nHardware failures can prevent employees from accessing the systems and tools they need. Our technicians diagnose equipment problems and work toward an appropriate repair or replacement solution to reduce unnecessary downtime."
        },
        {
          number: "02",
          title: "Extend Equipment Lifespan",
          description: "Get More Value From the Hardware You Already Own\n\nReplacing equipment isn't always the best solution. Proper maintenance, component replacement, and targeted upgrades can help extend the useful life of existing devices when they remain suitable for your business needs."
        },
        {
          number: "03",
          title: "Improve System Performance",
          description: "Address Hardware Limitations That Slow Your Team Down\n\nSlow computers aren't always caused by software. Limited memory, aging storage, thermal issues, or outdated components can also affect performance. We assess hardware conditions and identify practical improvements."
        },
        {
          number: "04",
          title: "Prevent Unexpected Failures",
          description: "Identify Hardware Problems Before They Become Major Disruptions\n\nEquipment can often show warning signs before it fails completely. Regular inspections and maintenance can help identify issues such as overheating, unusual device behavior, aging components, damaged connections, or other physical problems."
        },
        {
          number: "05",
          title: "Support Employee Productivity",
          description: "Keep the Technology Your Team Depends On Working Properly\n\nEmployees depend on more than just their computers. Monitors, keyboards, printers, scanners, webcams, docking stations, and other peripherals all contribute to their daily workflow.\n\nWe help keep these devices properly connected, configured, and operational."
        },
        {
          number: "06",
          title: "Control Hardware Costs",
          description: "Make Smarter Decisions About Repair, Upgrade, or Replacement\n\nNot every hardware problem requires purchasing a new device. We assess the condition, age, performance, compatibility, and business requirements of equipment before recommending the most practical option."
        }
      ]
    },
    benefits: [
      "Reduce hardware-related downtime",
      "Extend equipment lifespan",
      "Improve device performance",
      "Faster issue resolution",
      "Better IT asset management",
      "Minimize unexpected hardware failures",
      "Maintain business continuity"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Our *Hardware Support* Process",
      subtitle: "From Hardware Problems to Reliable Solutions\n\nHardware issues can range from a simple peripheral failure to a critical workstation or server problem. Our structured support process helps us understand the issue, identify the actual cause, apply the right solution, and make sure the equipment is ready for continued use.\n\nWe focus on practical solutions, whether that means repairing the existing equipment, replacing a faulty component, upgrading the system, or recommending replacement when the hardware is no longer suitable.",
      steps: [
        {
          number: "01",
          title: "Understand",
          description: "Start by Understanding the Problem\n\nWe begin by gathering information about the affected equipment, the symptoms being experienced, and how the issue is impacting your employees or business operations. This helps us determine the scope and priority of the problem before starting the technical investigation.\n\nWe look at:\n\n• Type and model of equipment\n• Reported symptoms\n• When the problem started\n• Previous issues or repairs\n• Business impact\n• Any recent hardware or configuration changes\n\nGoal: Clearly understand what is happening and which equipment requires attention.",
          icon: "Search"
        },
        {
          number: "02",
          title: "Diagnose",
          description: "Find the Actual Cause of the Hardware Problem\n\nOur technician physically inspects the equipment and tests relevant components to determine what is causing the issue. Rather than replacing hardware immediately, we assess whether the problem can be repaired or resolved through a component-level solution.\n\nDiagnosis may include:\n\n• Physical hardware inspection\n• Component testing\n• Power and connectivity checks\n• Memory and storage checks\n• Overheating and cooling inspection\n• Cable and peripheral testing\n• Hardware compatibility checks\n\nGoal: Identify the root cause and determine the most practical solution.",
          icon: "Activity"
        },
        {
          number: "03",
          title: "Resolve",
          description: "Repair, Replace, Configure, or Upgrade\n\nOnce the problem has been identified, we determine the appropriate corrective action based on the equipment's condition and your business requirements.\n\nThe solution may involve:\n\n• Repairing faulty hardware\n• Replacing damaged components\n• Reconnecting or configuring equipment\n• Installing compatible components\n• Replacing peripherals\n• Upgrading hardware where appropriate\n\nGoal: Restore the equipment to reliable working condition with minimal disruption.",
          icon: "Tool"
        },
        {
          number: "04",
          title: "Optimize",
          description: "Improve Performance Where It Makes Sense\n\nSometimes fixing the immediate problem isn't the only opportunity. If the equipment is still suitable but limited by aging or insufficient components, we can recommend practical upgrades to improve its performance and usefulness.\n\nOptimization may include:\n\n• RAM upgrades\n• Storage upgrades\n• Component improvements\n• Cooling improvements\n• Peripheral upgrades\n• Hardware compatibility improvements\n• Performance recommendations\n\nGoal: Get better performance and value from suitable existing equipment.",
          icon: "Zap"
        },
        {
          number: "05",
          title: "Maintain",
          description: "Keep Your Hardware Reliable Over Time\n\nHardware support doesn't have to end once a device is working again. Regular maintenance and periodic checks can help identify potential problems before they lead to unexpected failures.\n\nMaintenance may include:\n\n• Equipment inspections\n• Cleaning and physical checks\n• Cable and connection checks\n• Device health assessment\n• Component condition reviews\n• Maintenance recommendations\n• Future upgrade planning\n\nGoal: Keep your hardware reliable, maintainable, and ready for continued business use.",
          icon: "Shield"
        }
      ]
    },
    whoWeServeHeading: "*IT Solutions* Designed Around Your *Business Needs*",
    ctaTitle: "Don’t Let Hardware Problems Slow Your Business Down",
    ctaText: "From a failed workstation to critical infrastructure issues, our hardware specialists help you diagnose problems, restore equipment, and keep your technology performing reliably.",
    ctaButton: "Get Hardware Support",
    ctaButton2: "Talk to an IT Expert",
    ctaSupportingText: "Reliable hardware. Faster fixes. Less downtime."
  },

  "software-support": {
    id: "software-support",
    slug: "software-support",
    heroHeading: {
      start: "",
      highlight: "Software Support",
      end: " for a More Productive Workplace"
    },
    heroVideo: "/videos/software_support_hero.mp4",
    heroDescription: "Keep your business applications, operating systems, and software environment running smoothly with reliable software support. From installation and configuration to troubleshooting and updates, we help your teams work without unnecessary technical interruptions.",
    overviewImage: "/images/software_support_overview.png",
    overviewText: [
      "Software issues can be just as disruptive as hardware failures. Application crashes, compatibility problems, configuration errors, outdated software, and operating system issues can reduce productivity and create security risks.",
      "Our Software Support Services help businesses maintain a stable and efficient software environment. We troubleshoot application issues, configure software, assist users, manage updates, and help ensure your business applications perform as expected."
    ],
    whatWeProvideHeading: "Everything Your *Software Environment* Needs to *Perform*",
    benefitsHeading: "How Our *Software Support* Helps Your Business Perform Better",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Operating System Support",
        items: [
          "Windows support",
          "macOS support",
          "Operating system troubleshooting",
          "System configuration",
          "Updates and patches",
          "Performance optimization"
        ]
      },
      {
        title: "Business Application Support",
        items: [
          "Application installation",
          "Configuration",
          "Troubleshooting",
          "Compatibility issues",
          "Application errors",
          "User assistance"
        ]
      },
      {
        title: "Installation & Configuration",
        items: [
          "New software deployment",
          "License configuration",
          "Application settings",
          "User access configuration",
          "Integration assistance"
        ]
      },
      {
        title: "Updates & Patching",
        items: [
          "Software updates",
          "Security patches",
          "Version management",
          "Compatibility testing",
          "Update scheduling"
        ]
      }
    ],
    featureListSection: {
      title: "How *Software Support* Helps Your Business",
      subtitle: "Keep Your Team Productive and Your Applications Running Smoothly\n\nSoftware problems can quickly affect employee productivity, customer service, and day-to-day operations. From application errors and compatibility issues to updates, configuration problems, and performance slowdowns, even a small software issue can create unnecessary disruption.\n\nOur software support helps keep your applications, operating systems, and business tools stable, updated, and ready for everyday use, while addressing problems before they turn into recurring interruptions.",
      features: [
        {
          number: "01",
          title: "Reduce Software Downtime",
          description: "Get Applications Back on Track Faster\n\nApplication crashes, errors, compatibility problems, and unexpected software failures can interrupt important business tasks. Our support helps identify and resolve software issues quickly so employees can return to their normal workflow."
        },
        {
          number: "02",
          title: "Keep Employees Productive",
          description: "Give Your Team the Support They Need\n\nEmployees shouldn't have to spend valuable working hours trying to figure out technical problems. We provide assistance with the software they depend on, helping them overcome issues and get back to their work."
        },
        {
          number: "03",
          title: "Improve Application Performance",
          description: "Make Your Software Work More Efficiently\n\nSlow applications can be caused by configuration problems, outdated components, resource limitations, or conflicts between software and the operating system. We investigate the issue and identify practical ways to improve application performance."
        },
        {
          number: "04",
          title: "Prevent Recurring Problems",
          description: "Fix the Cause, Not Just the Symptom\n\nA temporary fix isn't always enough when the same software problem keeps coming back. We investigate recurring issues to understand what's causing them and recommend appropriate corrective actions."
        },
        {
          number: "05",
          title: "Maintain a Stable IT Environment",
          description: "Keep Your Software Ecosystem Working Together\n\nYour business depends on multiple applications, operating systems, drivers, updates, and configurations working together. Keeping these components properly maintained helps create a more stable and predictable IT environment."
        },
        {
          number: "06",
          title: "Support Business Growth",
          description: "Make It Easier to Adopt New Technology\n\nAs your business grows, your software requirements can change. New employees may need applications, teams may adopt new tools, or existing systems may need to be upgraded. Software support can help make these changes smoother and more manageable."
        }
      ]
    },
    benefits: [
      "Improve employee productivity",
      "Reduce software downtime",
      "Maintain secure software environments",
      "Resolve technical problems faster",
      "Keep applications updated",
      "Improve system reliability"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Everything Your *Business Software* Needs to Work Better",
      steps: [
        {
          number: "01",
          title: "Software Installation & Setup",
          description: "Get your essential software installed, configured, and ready to use.\n\nWe help install and configure business applications, productivity tools, operating systems, and other software according to your organization's requirements. We can also assist with initial settings, user preferences, and required dependencies.\n\n• New software installation\n• Business application setup\n• Initial configuration\n• Required components and dependencies\n• User and workstation setup\n• Basic post-installation testing"
        },
        {
          number: "02",
          title: "Software Troubleshooting",
          description: "Identify and resolve software problems that interrupt your daily work.\n\nFrom application crashes and unexpected errors to configuration problems and software conflicts, we investigate the issue to identify the underlying cause and restore normal functionality.\n\n• Application crashes and errors\n• Software freezing or not responding\n• Unexpected application behavior\n• Configuration issues\n• Software conflicts\n• Installation and startup problems"
        },
        {
          number: "03",
          title: "Operating System Support",
          description: "Keep your operating systems stable, updated, and working reliably.\n\nWe provide support for common operating-system-related issues, including configuration, updates, system errors, performance problems, and general troubleshooting.\n\n• Operating system configuration\n• System updates and patches\n• Startup and system errors\n• Driver-related issues\n• Performance troubleshooting\n• Basic system optimization"
        },
        {
          number: "04",
          title: "Application Configuration",
          description: "Configure applications to work properly within your business environment.\n\nDifferent applications may require specific settings, permissions, integrations, or user configurations. We help configure supported applications according to your operational requirements.\n\n• Application settings\n• User preferences\n• Permissions and access\n• Integration settings\n• Business-specific configurations\n• Application environment setup"
        },
        {
          number: "05",
          title: "Software Updates & Patches",
          description: "Keep your software current, compatible, and better protected.\n\nOutdated software can lead to compatibility issues, performance problems, and security concerns. We assist with managing updates and patches so supported applications and systems remain current.\n\n• Software updates\n• Operating system patches\n• Version upgrades\n• Compatibility checks\n• Update-related troubleshooting\n• Patch management assistance"
        },
        {
          number: "06",
          title: "Compatibility Support",
          description: "Make sure your software, hardware, and systems work together properly.\n\nWhen applications, operating systems, drivers, or devices don't work well together, we help identify the compatibility issue and determine the appropriate solution.\n\n• Software and OS compatibility\n• Application and hardware conflicts\n• Driver compatibility\n• Version-related issues\n• Legacy software challenges\n• Configuration conflicts"
        },
        {
          number: "07",
          title: "Software Performance Support",
          description: "Improve software performance and reduce unnecessary slowdowns.\n\nSlow applications can affect employee productivity and make everyday tasks frustrating. We investigate software-related performance issues and identify practical ways to improve the overall experience.\n\n• Application response times\n• Software configuration\n• Resource usage\n• Startup performance\n• Conflicting applications\n• Performance-related errors"
        },
        {
          number: "08",
          title: "License & Version Assistance",
          description: "Keep your software environment organized and properly managed.\n\nManaging software versions and licenses becomes increasingly important as your organization grows. We can assist with supported software licensing information, version management, installation, and configuration requirements.\n\n• Software version tracking\n• License-related configuration\n• Installation requirements\n• Version upgrades\n• License allocation support\n• Software environment documentation"
        }
      ]
    },
    whoWeServeHeading: "*Software Services* Built for Your *Organization*",
    ctaTitle: "Let’s Keep Your Software Working for Your Business",
    ctaText: "Your software should help your team work faster, not become another obstacle to getting work done. From troubleshooting everyday application issues to supporting your broader software environment, we're here to keep your technology reliable.",
    ctaButton: "Get Software Support",
    ctaButton2: "Talk to an IT Expert",
    ctaSupportingText: "Reliable software support. Faster solutions. Smoother business operations."
  },

  "network-management": {
    id: "network-management",
    slug: "network-management",
    heroHeading: {
      start: "Reliable ",
      highlight: "Network Management",
      end: " for Connected Businesses"
    },
    heroVideo: "/videos/network_management_hero.mp4",
    heroDescription: "Build a faster, more secure, and dependable business network with proactive network management. We monitor, maintain, troubleshoot, and optimize your network infrastructure to keep your employees, systems, and applications connected.",
    overviewImage: "/images/network_management_overview.png",
    overviewHeading: "Keep Your Network Connected, Reliable, and Ready for Business.",
    overviewSubtitle: "Reliable network management for the systems, people, and applications your business depends on.",
    overviewText: [
      "Your business relies on its network to connect employees with applications, cloud services, servers, communication tools, and critical business data. When connectivity becomes slow, unstable, or unavailable, even routine tasks can quickly become difficult.",
      "Our Network Management Services help businesses build and maintain a more reliable network environment through proactive monitoring, troubleshooting, configuration, security, performance optimization, and ongoing maintenance. We work to identify potential issues early and keep your network performing as your business grows."
    ],
    whatWeProvideHeading: "Complete *Network Management* Solutions for Your *Business*",

    bottomSectionContent: {
      enabled: true,
      title: "Our *Network Management* Approach",
      subtitle: "A Proactive Approach to a More Reliable Network\n\nA reliable network doesn't happen by simply fixing problems when they occur. Our structured approach combines assessment, continuous monitoring, troubleshooting, optimization, and regular maintenance to help keep your network stable, efficient, and prepared for changing business needs.",
      steps: [
        {
          number: "01",
          title: "Assess",
          description: "Understand Your Network From the Ground Up\n\nWe begin by evaluating your existing network environment to understand how your infrastructure is connected and how it is performing. This gives us a clear picture of your current setup and helps identify potential weaknesses or areas for improvement.\n\nWe evaluate:\n\n• Routers, switches, and access points\n• Wired and wireless connectivity\n• Network infrastructure and cabling\n• Device configuration\n• Network performance and capacity\n• Existing connectivity challenges\n\nGoal: Establish a clear understanding of your network and identify priorities for improvement.",
          icon: "Search"
        },
        {
          number: "02",
          title: "Monitor",
          description: "Keep Visibility Into Network Performance\n\nContinuous monitoring helps provide visibility into the health and performance of your network. We look for unusual activity, connectivity problems, performance changes, and equipment issues that may require attention.\n\nWe monitor:\n\n• Network availability\n• Device health and status\n• Performance and bandwidth usage\n• Connectivity issues\n• Network performance trends\n• Potential equipment problems\n\nGoal: Identify warning signs early instead of waiting for a major network failure.",
          icon: "Activity"
        },
        {
          number: "03",
          title: "Troubleshoot",
          description: "Find the Root Cause When Problems Occur\n\nWhen a network issue affects your business, we investigate the problem systematically rather than relying on temporary fixes. Our technicians work to determine where the issue originates and what is required to restore reliable connectivity.\n\nTroubleshooting may involve:\n\n• Diagnosing connectivity failures\n• Testing network devices\n• Checking configurations\n• Investigating slow network performance\n• Identifying faulty hardware or cabling\n• Resolving recurring network problems\n\nGoal: Restore normal network operation while addressing the underlying cause of the problem.",
          icon: "Tool"
        },
        {
          number: "04",
          title: "Optimize",
          description: "Improve Performance as Your Network Evolves\n\nNetwork requirements can change as you add users, devices, applications, cloud services, and locations. We review configurations and resource usage to identify opportunities to improve performance, reliability, and efficiency.\n\nOptimization can include:\n\n• Fine-tuning network configurations\n• Improving Wi-Fi performance\n• Addressing network bottlenecks\n• Reviewing bandwidth utilization\n• Optimizing device settings\n• Recommending infrastructure improvements\n\nGoal: Keep your network performing efficiently as your business and technology requirements change.",
          icon: "Zap"
        },
        {
          number: "05",
          title: "Maintain",
          description: "Keep Your Network Ready for What's Next\n\nRegular maintenance helps prevent avoidable issues and keeps network infrastructure in a reliable condition. We help keep devices, configurations, and network components properly maintained as your environment changes.\n\nMaintenance can include:\n\n• Network equipment checks\n• Configuration reviews\n• Firmware and software updates\n• Device health checks\n• Connectivity testing\n• Network documentation\n• Planning for future infrastructure needs\n\nGoal: Maintain a stable network that can support your business today and adapt to future requirements.",
          icon: "Shield"
        }
      ]
    },
    benefitsHeading: "Why Proactive *Network Management* is Essential",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Network Infrastructure",
        items: [
          "Routers",
          "Switches",
          "Firewalls",
          "Wireless networks",
          "LAN/WAN environments",
          "Network servers"
        ]
      },
      {
        title: "Network Monitoring",
        items: [
          "Network performance",
          "Connectivity",
          "Bandwidth utilization",
          "Device health",
          "Network availability",
          "Potential issues"
        ]
      },
      {
        title: "Wi-Fi Management",
        items: [
          "Wireless configuration",
          "Wi-Fi optimization",
          "Coverage analysis",
          "Access point configuration",
          "Performance troubleshooting"
        ]
      },
      {
        title: "Network Security",
        items: [
          "Firewall configuration",
          "Access control",
          "Network segmentation",
          "Security monitoring",
          "Unauthorized access detection"
        ]
      }
    ],
    featureListSection: {
      title: "How *Network Management* Helps Your Business",
      subtitle: "Keep Your Business Connected, Productive & Ready\n\nA reliable network is the backbone of modern business operations. Employees depend on stable connectivity to access applications, cloud services, servers, communication platforms, shared resources, and business data.\n\nOur Network Management Services help maintain a stable and efficient network environment through proactive monitoring, troubleshooting, configuration, optimization, and ongoing maintenance. By identifying potential issues early and keeping your infrastructure properly managed, we help reduce disruptions and support your business as it grows.",
      features: [
        {
          number: "01",
          title: "Reduce Network Downtime",
          description: "Keep Critical Connectivity Available When Your Team Needs It\n\nNetwork outages and connectivity failures can quickly affect employees, applications, and business operations. Proactive monitoring and timely troubleshooting can help identify problems before they result in extended interruptions."
        },
        {
          number: "02",
          title: "Improve Network Performance",
          description: "Create a Faster and More Efficient Network Environment\n\nA network can become slower as the number of users, devices, applications, and workloads increases. We evaluate network performance and identify areas where configurations, resources, or infrastructure may need improvement."
        },
        {
          number: "03",
          title: "Maintain Reliable Connectivity",
          description: "Keep People, Devices, and Systems Connected\n\nYour network connects more than computers. It supports printers, servers, cloud platforms, phones, security devices, applications, and other business technology. We help maintain the connectivity between these components."
        },
        {
          number: "04",
          title: "Identify Problems Earlier",
          description: "Detect Potential Network Issues Before They Become Major Disruptions\n\nWaiting until a network fails completely can lead to unnecessary downtime. Ongoing monitoring helps identify unusual performance, equipment problems, connectivity changes, and other warning signs that may require attention."
        },
        {
          number: "05",
          title: "Support Business Growth",
          description: "Build a Network That Can Adapt as Your Business Changes\n\nAs your organization grows, your network needs grow with it. More employees, devices, applications, locations, and cloud services can place additional demands on your infrastructure.\n\nWe help businesses plan and manage network changes so their environment can evolve without unnecessary complexity."
        },
        {
          number: "06",
          title: "Simplify Network Management",
          description: "Let Experienced Professionals Handle the Technical Complexity\n\nManaging routers, switches, access points, firewalls, connectivity, configurations, and network performance can require significant technical knowledge and ongoing attention.\n\nOur network support helps reduce that burden by providing professional assistance with the day-to-day management and troubleshooting of your network environment."
        }
      ]
    },
    benefits: [
      "Improved network performance",
      "Reduced downtime",
      "Better connectivity",
      "Increased network visibility",
      "Improved security",
      "Faster troubleshooting",
      "Scalable infrastructure"
    ],
    whoWeServeHeading: "*Network Solutions* Scaled for Your *Operations*",
    ctaTitle: "Is Your Network Ready for Your Business?",
    ctaText: "A slow or unreliable network can affect everything from employee productivity to customer service. Let our network specialists help you build and maintain a network that is stable, secure, scalable, and ready for everyday business demands.",
    ctaButton: "Get Network Support",
    ctaButton2: "Talk to a Network Expert",
    ctaSupportingText: "Better connectivity. Stronger performance. Reliable business operations."
  },

  "cloud-services": {
    id: "cloud-services",
    slug: "cloud-services",
    heroHeading: {
      start: "Secure, Scalable ",
      highlight: "Cloud Solutions",
      end: " for Modern Businesses"
    },
    heroVideo: "/videos/cloud_services_hero.mp4",
    heroDescription: "Move beyond traditional infrastructure with cloud solutions designed around your business needs. We help organizations adopt, manage, secure, and optimize cloud environments while improving scalability, accessibility, and operational efficiency.",
    overviewImage: "/images/cloud_services_overview.png",
    overviewHeading: "Your Technology Should Support Your Business, *Not Slow It Down.*",
    overviewSubtitle: "Flexible cloud solutions built for reliable, secure, and scalable business operations.",
    overviewText: [
      "Cloud technology gives businesses the ability to access applications, data, and IT resources from virtually anywhere. But without the right strategy, moving to the cloud can also introduce challenges around security, performance, cost, scalability, and ongoing management.",
      "Our Cloud Services help you build and manage a cloud environment that works around your business needs. From planning and migration to configuration, monitoring, security, and optimization, we provide the technical expertise needed to make your cloud infrastructure reliable, efficient, and ready to scale."
    ],
    whatWeProvideHeading: "Comprehensive *Cloud Services* for Modern *Workplaces*",
    benefitsHeading: "How Our *Cloud Solutions* Transform Your Business",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Cloud Migration",
        items: [
          "Infrastructure migration",
          "Application migration",
          "Data migration",
          "Migration planning",
          "Cloud readiness assessment",
          "Migration strategy"
        ]
      },
      {
        title: "Cloud Management",
        items: [
          "Infrastructure management",
          "Resource monitoring",
          "Performance optimization",
          "User access management",
          "Backup management",
          "Environment maintenance"
        ]
      },
      {
        title: "Cloud Security",
        items: [
          "Identity and access management",
          "Security configuration",
          "Access policies",
          "Data protection",
          "Security monitoring"
        ]
      },
      {
        title: "Backup & Recovery",
        items: [
          "Cloud-based backups",
          "Automated backup strategies",
          "Data recovery",
          "Disaster recovery planning",
          "Business continuity support"
        ]
      }
    ],
    benefits: [
      "Reduce infrastructure costs",
      "Scale resources as needed",
      "Improve accessibility",
      "Support remote work",
      "Improve business continuity",
      "Increase operational flexibility",
      "Reduce dependency on physical infrastructure"
    ],
    featureListSection: {
      title: "How *Cloud Services* Help Your Business",
      subtitle: "Work Smarter With a More Flexible IT Environment\n\nModern businesses need technology that can adapt as quickly as they do. Cloud services help reduce dependence on physical infrastructure while giving your team easier access to applications, data, and IT resources.\n\nFrom supporting remote teams to improving collaboration and business continuity, a well-designed cloud environment can make your IT infrastructure more flexible, scalable, and easier to manage.",
      features: [
        {
          number: "01",
          title: "Work From Anywhere",
          description: "Give your team secure access to the resources they need, wherever they work.\n\nCloud-based applications and storage allow employees to access important files, business systems, and productivity tools from different locations and devices. This makes it easier to support remote, hybrid, and multi-location teams."
        },
        {
          number: "02",
          title: "Scale With Your Business",
          description: "Adapt your IT resources as your business grows.\n\nTraditional infrastructure often requires businesses to purchase additional servers, storage, or hardware when demand increases. Cloud environments can make it easier to increase or reduce resources based on changing workloads and business requirements."
        },
        {
          number: "03",
          title: "Reduce Infrastructure Complexity",
          description: "Spend less time managing physical IT infrastructure.\n\nMoving suitable workloads to the cloud can reduce the amount of physical hardware your business needs to maintain. This can simplify infrastructure management and allow your team to focus more on business operations instead of constantly managing servers and storage."
        },
        {
          number: "04",
          title: "Improve Business Continuity",
          description: "Keep critical systems and data better prepared for unexpected disruptions.\n\nHardware failures, power issues, natural events, or other unexpected problems can affect business operations. Properly designed cloud services can support backup, recovery, and access strategies that help businesses respond more effectively when disruptions occur."
        },
        {
          number: "05",
          title: "Enable Better Collaboration",
          description: "Give your teams easier ways to work together.\n\nCloud-based collaboration tools allow employees to access, share, and work on information without relying entirely on local storage or being in the same office. Teams can collaborate across departments, locations, and working environments."
        },
        {
          number: "06",
          title: "Improve IT Flexibility",
          description: "Build an IT environment that can adapt to changing business needs.\n\nBusiness requirements don't remain the same forever. New applications, additional employees, changing workloads, and new locations may require your IT environment to evolve. Cloud services can provide a more adaptable foundation for these changes."
        }
      ]
    },
    bottomSectionContent: {
      enabled: true,
      title: "A *Smarter Way* to Move, Manage & Optimize Your *Cloud*",
      subtitle: "Moving to the cloud is more than simply transferring applications and data. A successful cloud environment needs the right planning, security, architecture, and ongoing management.\n\nOur structured approach helps businesses move to the cloud with greater clarity and control, from understanding your current environment to continuously improving performance, security, and efficiency.",
      steps: [
        {
          number: "01",
          title: "Assess",
          description: "Understand Where You Are Today\n\nWe begin by evaluating your existing IT environment, including infrastructure, applications, workloads, data, users, and business requirements. This helps us understand what should move to the cloud, what may need to change, and where potential challenges may exist.\n\n• Existing servers and infrastructure\n• Applications and workloads\n• Data and storage requirements\n• Current network environment\n• User and access requirements\n• Business goals and operational needs"
        },
        {
          number: "02",
          title: "Plan",
          description: "Build the Right Cloud Strategy\n\nOnce we understand your environment, we develop a practical cloud strategy around your business objectives. We consider your budget, security requirements, workload requirements, scalability needs, and long-term growth plans.\n\n• Selecting suitable cloud services\n• Defining migration priorities\n• Planning workloads and resources\n• Establishing security and access requirements\n• Identifying potential risks\n• Creating a realistic implementation roadmap"
        },
        {
          number: "03",
          title: "Migrate",
          description: "Move to the Cloud With Minimal Disruption\n\nWe help transition appropriate applications, workloads, and data into the cloud while carefully managing the migration process. The goal is to reduce unnecessary downtime and ensure that critical business operations continue with as little disruption as possible.\n\n• Workload and data migration\n• Application configuration\n• Data integrity\n• Connectivity and access\n• Testing migrated resources\n• Coordinating migration activities\n• Minimizing operational disruption"
        },
        {
          number: "04",
          title: "Secure",
          description: "Protect Your Cloud Environment\n\nSecurity is built into the cloud environment rather than treated as an afterthought. We help establish appropriate access controls, authentication, backup strategies, and other security measures based on your business requirements.\n\n• User access and permissions\n• Identity and authentication controls\n• Data protection\n• Backup and recovery\n• Network security\n• Monitoring and security practices\n• Reducing unnecessary access and exposure"
        },
        {
          number: "05",
          title: "Optimize",
          description: "Keep Your Cloud Environment Performing Efficiently\n\nCloud management doesn't stop after migration. We continuously look for opportunities to improve performance, resource utilization, reliability, and operational efficiency.\n\n• Monitoring resource usage\n• Improving performance\n• Identifying unnecessary resources\n• Managing cloud costs\n• Improving reliability\n• Adjusting resources as requirements change\n• Preparing the environment for future growth"
        }
      ]
    },
    whoWeServeHeading: "*Cloud Infrastructure* Tailored to Your *Industry*",
    ctaTitle: "Ready to Move Your Business to the Cloud?",
    ctaText: "Whether you're planning your first cloud migration or looking to improve an existing environment, we're here to help you create a cloud setup that is secure, scalable, reliable, and built around the way your business works.",
    ctaButton: "Get Cloud Support",
    ctaButton2: "Talk to an IT Expert",
    ctaSupportingText: "Smarter cloud solutions. Greater flexibility. Better business continuity."
  },

  "cybersecurity": {
    id: "cybersecurity",
    slug: "cybersecurity",
    heroHeading: {
      start: "Protect Your Business From Evolving ",
      highlight: "Cyber Threats",
      end: ""
    },
    heroVideo: "/videos/digital_shield_protecting_it_inf.mp4",
    heroDescription: "Strengthen your organization's security with proactive cybersecurity solutions designed to protect systems, networks, applications, and business data from modern cyber threats.",
    overviewImage: "/images/cybersecurity_overview.png",
    overviewHeading: "Your Security Should Stay *Ahead of the Threat*.",
    overviewSubtitle: "Practical cybersecurity solutions designed to protect your business, data, and digital operations.",
    overviewText: [
      "Cyber threats can affect businesses of every size. Phishing attempts, malware, ransomware, unauthorized access, compromised accounts, and data breaches can disrupt operations and put valuable business information at risk.",
      "Our Cybersecurity Services help strengthen your security from multiple angles. We assess vulnerabilities, improve security controls, protect devices and accounts, monitor potential threats, and help your business respond more effectively to security risks."
    ],
    whatWeProvideHeading: "Advanced *Cybersecurity* Measures to *Protect* Your Data",
    benefitsHeading: "The Value of Proactive *Cyber Defense*",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Endpoint Security",
        items: [
          "Device security",
          "Malware protection",
          "Security configuration",
          "Endpoint monitoring",
          "Threat detection"
        ]
      },
      {
        title: "Network Security",
        items: [
          "Firewall management",
          "Network monitoring",
          "Access controls",
          "Network segmentation",
          "Security configuration"
        ]
      },
      {
        title: "Identity & Access",
        items: [
          "User access management",
          "Permission management",
          "Authentication controls",
          "Account security",
          "Privileged access management"
        ]
      },
      {
        title: "Security Monitoring",
        items: [
          "Threat monitoring",
          "Suspicious activity detection",
          "Security alerts",
          "Incident investigation",
          "Security response"
        ]
      }
    ],
    featureListSection: {
      title: "How *Cybersecurity* Helps Your Business",
      subtitle: "Stay Protected Without Slowing Your Business Down\n\nCybersecurity is about more than reacting to attacks after they happen. A strong security approach helps identify risks early, protect important business resources, and reduce the potential impact of security incidents.\n\nOur cybersecurity services help businesses strengthen their security across devices, accounts, networks, applications, and data, so your team can work confidently while your critical information remains better protected.",
      features: [
        {
          number: "01",
          title: "Reduce Security Risks",
          description: "Identify Weak Points Before They Become Bigger Problems\n\nEvery IT environment can have potential vulnerabilities, from outdated software and weak configurations to unnecessary access and unsecured devices. Identifying these weaknesses early can help reduce the opportunities available to attackers."
        },
        {
          number: "02",
          title: "Protect Business Data",
          description: "Keep Critical Information Better Protected\n\nBusiness data can include customer information, financial records, employee details, credentials, documents, and operational information. Appropriate security controls can help reduce the risk of unauthorized access, loss, or exposure."
        },
        {
          number: "03",
          title: "Prevent Unauthorized Access",
          description: "Make Sure the Right People Have the Right Access\n\nWeak passwords, excessive permissions, and poorly managed accounts can increase security risks. Strong authentication and access controls help businesses control who can access systems, applications, and information."
        },
        {
          number: "04",
          title: "Detect Threats Earlier",
          description: "Identify Suspicious Activity Before It Escalates\n\nEarly detection can make a significant difference when dealing with potential security incidents. Monitoring relevant systems and activity can help identify unusual behavior, suspicious access attempts, or other warning signs."
        },
        {
          number: "05",
          title: "Support Business Continuity",
          description: "Stay Better Prepared When Security Incidents Occur\n\nA cyber incident can interrupt access to systems, applications, or important data. Security planning, backups, recovery processes, and appropriate protective measures can help reduce the potential impact on everyday business operations."
        },
        {
          number: "06",
          title: "Build Customer Trust",
          description: "Show That Security Is a Business Priority\n\nCustomers and partners want confidence that their information is being handled responsibly. A proactive approach to cybersecurity demonstrates that your organization takes data protection, access control, and digital security seriously."
        }
      ]
    },
    featureListSection2: {
      title: "A Layered Approach to *Business Security*",
      subtitle: "Protection Across Every Part of Your IT Environment\n\nModern businesses rely on a connected combination of devices, networks, applications, user accounts, data, and cloud services. A weakness in any one of these areas can create additional security risk.\n\nOur layered approach looks at your IT environment as a whole, helping strengthen security controls across the technologies your business depends on every day.",
      features: [
        {
          number: "01",
          title: "Endpoints",
          description: "Protect the Devices Your Team Uses Every Day\n\nLaptops, desktops, servers, and other connected devices can become entry points for malware, unauthorized access, or data loss. We help establish appropriate security measures to keep business endpoints better protected."
        },
        {
          number: "02",
          title: "Networks",
          description: "Create a Stronger Foundation for Secure Connectivity\n\nYour network connects employees, devices, applications, servers, and external resources. Proper configuration and monitoring can help reduce unnecessary exposure and identify unusual network activity."
        },
        {
          number: "03",
          title: "Applications",
          description: "Reduce Risks Within the Software Your Business Depends On\n\nBusiness applications often handle important information and may connect to other systems and services. Keeping applications properly configured, updated, and appropriately accessed can help reduce security risks."
        },
        {
          number: "04",
          title: "Users & Accounts",
          description: "Control Who Can Access Your Business Resources\n\nPeople and user accounts are an important part of your security environment. Strong authentication and carefully managed permissions help ensure that users have appropriate access to the systems and information they need."
        },
        {
          number: "05",
          title: "Data",
          description: "Protect the Information That Matters Most\n\nBusiness data can include customer records, financial information, employee information, credentials, documents, and operational files. Appropriate protection, backup, and recovery practices can help reduce the potential impact of data loss or unauthorized access."
        },
        {
          number: "06",
          title: "Cloud Environments",
          description: "Extend Security to Your Cloud Infrastructure\n\nCloud services have become an important part of modern IT environments. Cloud accounts, applications, workloads, storage, and access permissions all require appropriate security controls."
        }
      ]
    },
    benefits: [
      "Protect sensitive business data",
      "Reduce security risks",
      "Improve threat visibility",
      "Strengthen access controls",
      "Reduce potential downtime",
      "Improve security awareness",
      "Support regulatory requirements"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Our *Cybersecurity* Approach",
      subtitle: "Identify. Protect. Detect. Respond. Improve.\n\nCybersecurity is not a one-time activity. As your business, users, applications, and technology change, your security requirements change as well. Our structured approach helps you understand your risks, strengthen your defenses, identify potential threats, and continuously improve your overall security posture.",
      steps: [
        {
          number: "01",
          title: "Assess",
          description: "Understand Your Current Security Environment\n\nWe begin by reviewing your existing IT environment to understand how systems, devices, accounts, applications, networks, and data are currently protected. This helps identify security gaps and areas that may require additional attention.\n\nWe evaluate:\n\n• Existing security controls\n• Devices and endpoints\n• User accounts and permissions\n• Network configuration\n• Applications and software\n• Data protection practices\n• Potential vulnerabilities and exposure points\n\nGoal: Build a clear picture of your current security posture and identify priority areas for improvement."
        },
        {
          number: "02",
          title: "Protect",
          description: "Strengthen the Security of Your IT Environment\n\nBased on the assessment, we help implement appropriate security controls designed around your business requirements. Protection should cover more than just individual devices; it should extend across users, systems, networks, applications, and data.\n\nProtection measures may include:\n\n• Endpoint security\n• Access and permission controls\n• Multi-factor authentication\n• Firewall and network security\n• Software and security updates\n• Backup and recovery measures\n• Security configuration improvements\n\nGoal: Reduce avoidable security weaknesses and create stronger layers of protection."
        },
        {
          number: "03",
          title: "Monitor",
          description: "Keep an Eye on Potential Security Threats\n\nSecurity doesn't stop after protective measures are implemented. Ongoing monitoring helps identify unusual activity, security alerts, suspicious access attempts, and other indicators that may require investigation.\n\nWe focus on:\n\n• Suspicious login activity\n• Unusual account behavior\n• Security alerts\n• Endpoint activity\n• Network events\n• Potential malware indicators\n• Changes that may introduce security risks\n\nGoal: Identify potential issues earlier so they can be investigated before they develop into larger incidents."
        },
        {
          number: "04",
          title: "Respond",
          description: "Investigate and Contain Security Issues\n\nWhen a potential security incident occurs, a quick and organized response can help limit its impact. We help investigate the issue, understand what happened, and take appropriate steps to contain the problem.\n\nResponse activities may include:\n\n• Investigating security alerts\n• Identifying affected systems or accounts\n• Isolating affected devices where appropriate\n• Reviewing suspicious activity\n• Removing or addressing identified threats\n• Supporting system recovery\n• Documenting the incident and recommended actions\n\nGoal: Contain the issue, reduce disruption, and help restore normal operations safely."
        },
        {
          number: "05",
          title: "Improve",
          description: "Continuously Strengthen Your Security Posture\n\nCybersecurity threats and business environments continue to evolve. After addressing immediate risks, we look for opportunities to improve security controls, processes, configurations, and user practices over time.\n\nContinuous improvement can include:\n\n• Reviewing security controls\n• Addressing newly identified vulnerabilities\n• Improving access policies\n• Updating security configurations\n• Strengthening backup and recovery practices\n• Reviewing lessons from security incidents\n• Adapting security measures as your business grows"
        }
      ]
    },
    whoWeServeHeading: "*Security Frameworks* Designed for Your *Environment*",
    ctaTitle: "Don’t Wait for a Security Incident to Protect Your Business",
    ctaText: "Every connected device, account, application, and network can introduce security risks. Build a stronger security foundation today with cybersecurity solutions designed around your business.",
    ctaButton: "Secure Your Business",
    ctaButton2: "Talk to a Security Expert",
    ctaSupportingText: "Stronger security. Lower risk. Greater confidence."
  },

  "managed-it-services": {
    id: "managed-it-services",
    slug: "managed-it-services",
    heroHeading: {
      start: "Complete ",
      highlight: "IT Management",
      end: " Without the Complexity"
    },
    heroVideo: "/videos/unified_enterprise_it_ecosystem.mp4",
    heroDescription: "Let our IT experts manage your technology environment while you focus on growing your business. Our Managed IT Services provide proactive monitoring, maintenance, support, security, and strategic IT management under one comprehensive solution.",
    overviewImage: "/images/managed_it_overview.png",
    overviewText: [
      "Managing IT internally can become expensive and complicated as your business grows. Hiring multiple specialists, maintaining infrastructure, responding to issues, and keeping systems secure can take valuable time away from your core business.",
      "Our Managed IT Services provide businesses with an experienced IT team that works as an extension of their organization. Instead of waiting for problems to occur, we take a proactive approach to maintaining your IT environment."
    ],
    whatWeProvideHeading: "End-to-End *Managed IT* for Total *Peace of Mind*",
    benefitsHeading: "How *Managed IT* Accelerates Your Business Growth",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "24/7 Monitoring",
        items: [
          "Network monitoring",
          "Server monitoring",
          "Device monitoring",
          "System health monitoring",
          "Performance monitoring"
        ]
      },
      {
        title: "Proactive Maintenance",
        items: [
          "Software updates",
          "Security patches",
          "System optimization",
          "Device maintenance",
          "Preventive troubleshooting"
        ]
      },
      {
        title: "IT Help Desk",
        items: [
          "User support",
          "Technical troubleshooting",
          "Software assistance",
          "Hardware assistance",
          "Remote support"
        ]
      },
      {
        title: "Security Management",
        items: [
          "Endpoint security",
          "Network security",
          "Access management",
          "Security monitoring",
          "Threat response"
        ]
      }
    ],
    featureListSection: {
      title: "How *Managed IT Services* Help Your Business",
      subtitle: "Stay Focused on Your Business While We Manage Your IT\n\nManaging technology requires continuous attention, from monitoring systems and maintaining devices to troubleshooting issues and supporting employees. Our Managed IT Services take a proactive approach to your IT environment, helping keep your systems reliable, your employees productive, and your technology aligned with your business requirements.",
      features: [
        {
          number: "01",
          title: "Reduce IT Downtime",
          description: "IT downtime can interrupt employee productivity, delay important work, and affect day-to-day business operations. With proactive monitoring, regular maintenance, and ongoing technical support, we help identify potential issues early and address them before they become major disruptions. When problems do occur, our remote and on-site support helps get affected systems back into operation as quickly as possible."
        },
        {
          number: "02",
          title: "Improve System Reliability",
          description: "Your business technology needs to work consistently, not just when something goes wrong. Ongoing IT management helps keep hardware, software, networks, cloud environments, and other essential systems properly maintained and configured. Regular checks and maintenance can help create a more stable IT environment and reduce recurring technical problems."
        },
        {
          number: "03",
          title: "Get Faster Technical Assistance",
          description: "When employees encounter an IT problem, waiting too long for assistance can affect their ability to work. Managed IT support gives your team access to technical assistance when they need it, with remote support for suitable issues and on-site assistance when physical intervention is required."
        },
        {
          number: "04",
          title: "Predictable IT Management",
          description: "Managing IT reactively can make it difficult to plan resources and respond consistently to technical requirements. An ongoing managed service model provides a structured approach to IT management, making it easier to plan your support requirements and maintain your technology environment over time.\n\nWith monthly managed support, businesses can have an ongoing IT service relationship rather than handling every technical requirement as a separate problem. The project brief identifies monthly retainers as one of the company's service models."
        },
        {
          number: "05",
          title: "Improve Employee Productivity",
          description: "Employees depend on computers, applications, networks, cloud platforms, and other technology throughout their working day. When these tools aren't working properly, even small technical problems can interrupt productivity. Our managed IT approach helps keep the technology your employees rely on available, functional, and properly supported."
        },
        {
          number: "06",
          title: "Scale With Your Business",
          description: "As your business grows, your IT requirements grow with it. More employees can mean more computers, users, applications, network devices, cloud resources, and security requirements. Managed IT Services provide a flexible foundation that can adapt as your technology environment becomes larger or more complex."
        }
      ]
    },
    benefits: [
      "Predictable IT costs",
      "Reduced downtime",
      "Proactive issue prevention",
      "Access to IT expertise",
      "Improved security",
      "Faster technical support",
      "Scalable IT infrastructure",
      "Better employee productivity"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Our *Managed IT* Approach",
      subtitle: "A Structured Approach to Better IT Management\n\nEffective IT management is more than simply fixing problems when they occur. Our approach focuses on understanding your technology environment, planning the right support strategy, managing day-to-day IT requirements, continuously improving performance, and providing reliable assistance whenever your business needs it.\n\nFrom ongoing monthly IT support to specific technology requirements, we follow a structured process designed to keep your IT environment organized, reliable, and aligned with your business needs.",
      steps: [
        {
          number: "01",
          title: "Assess",
          description: "Understand Your IT Environment Before We Manage It\nEvery business has a different technology setup. Before providing ongoing support, we take the time to understand your existing IT environment, infrastructure, devices, users, applications, and operational requirements.\nThis helps establish a clear understanding of what your business currently uses, where potential challenges exist, and what areas may require ongoing attention.\nWhat we focus on:\n• Existing IT infrastructure\n• Computers and business devices\n• Network environment\n• Software and applications\n• Cloud resources\n• User and access requirements\n• Current technical challenges\n• Business-specific IT requirements\nGoal:\nBuild a clear picture of your IT environment and identify the areas that require support and management."
        },
        {
          number: "02",
          title: "Plan",
          description: "Create an IT Management Strategy Around Your Business\nOnce we understand your environment, we develop a practical approach for managing your IT requirements. The plan is based on your existing infrastructure, business operations, support requirements, and future technology needs.\nRather than applying the same solution to every business, we focus on creating a support approach that fits your actual environment.\nWhat we focus on:\n• Define support requirements\n• Identify priority systems and devices\n• Establish maintenance requirements\n• Plan monitoring and support activities\n• Identify areas for improvement\n• Determine remote and on-site support requirements\n• Align IT management with business needs\nGoal:\nCreate a clear and practical roadmap for managing your technology effectively."
        },
        {
          number: "03",
          title: "Manage",
          description: "Keep Your IT Environment Running Day After Day\nOnce the support approach is established, we take care of the ongoing IT requirements that keep your business technology functioning properly.\nThis includes technical assistance, system maintenance, monitoring, troubleshooting, and day-to-day IT management across the areas covered by your service.\nWhat we manage:\n• IT systems and devices\n• Network infrastructure\n• Software and applications\n• Cloud environments\n• User and access requirements\n• Hardware-related issues\n• Technical troubleshooting\n• Routine maintenance\n• Ongoing IT support\nGoal:\nMaintain a stable and dependable IT environment while reducing the burden of day-to-day technology management on your business."
        },
        {
          number: "04",
          title: "Optimize",
          description: "Continuously Improve Your IT Environment\nIT requirements change as businesses grow. Systems that work well today may need improvements as your team, devices, applications, and infrastructure expand.\nOur approach therefore goes beyond basic maintenance. We look for opportunities to improve the performance, reliability, security, and efficiency of your IT environment.\nWhat we focus on:\n• Identify recurring IT problems\n• Improve system performance\n• Optimize network performance\n• Review existing configurations\n• Identify outdated technology\n• Recommend appropriate upgrades\n• Improve IT efficiency\n• Support changing business requirements\nGoal:\nMake your technology environment more efficient, reliable, and better prepared for future requirements."
        },
        {
          number: "05",
          title: "Support",
          description: "Reliable Assistance Whenever Your Business Needs It\nTechnology problems can happen at any time. When your team needs assistance, our support model provides access to technical help through remote and on-site support, depending on the nature of the issue.\nRemote support can help address suitable software, configuration, connectivity, and user-related problems, while on-site assistance can be provided when a situation requires hands-on technical attention.\nOur support can include:\n• Remote technical assistance\n• On-site IT support\n• Hardware troubleshooting\n• Software troubleshooting\n• Network troubleshooting\n• User assistance\n• System configuration\n• IT issue resolution\n• Ongoing technical guidance\nGoal:\nGive your business a reliable IT support partner that can respond when technical assistance is required."
        }
      ]
    },
    whoWeServeHeading: "*Managed Services* That Grow With Your *Company*",
    ctaTitle: "Let Us Manage Your IT. You Focus on Your Business.",
    ctaText: "Your IT environment needs continuous attention to stay reliable, secure, and ready for growth. With managed IT support, you get an ongoing technology partner who can help manage everyday requirements, address technical issues, and support your changing business needs.",
    ctaButton: "Get Managed IT Support",
    ctaButton2: "Talk to an IT Expert",
    ctaSupportingText: "Proactive IT management. Responsive support. Reliable business technology."
  },

  "remote-support": {
    id: "remote-support",
    slug: "remote-support",
    heroHeading: {
      start: "Fast ",
      highlight: "IT Support",
      end: ", Wherever Your Team Works"
    },
    heroVideo: "/videos/remote_support_hero.mp4",
    heroDescription: "Resolve technical issues quickly without waiting for an on-site visit. Our remote IT support services provide fast troubleshooting and assistance for employees, devices, applications, and systems from virtually anywhere.",
    overviewImage: "/images/remote_support_overview.png",
    overviewHeading: "IT Support That Works *Wherever Your Team Does*.",
    overviewSubtitle: "Fast, reliable technical assistance without waiting for an on-site visit.",
    overviewText: [
      "Modern businesses don't always operate from a single location. Your employees may work from home, different offices, branch locations, or while travelling. When technical problems occur, waiting for someone to arrive on-site can lead to unnecessary delays and lost productivity.",
      "Our Remote IT Support Services give your team quick access to technical expertise from wherever they are working. We remotely diagnose software, system, application, and connectivity issues, apply appropriate solutions, and help get your employees back to work with minimal disruption."
    ],
    whatWeProvideHeading: "Fast and Reliable *Remote IT Support* When You *Need It*",
    benefitsHeading: "The Benefits of Instant *Remote Assistance*",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Device & System Support",
        items: [
          "Desktop computers",
          "Laptops",
          "Business applications",
          "Operating systems",
          "Device configuration"
        ]
      },
      {
        title: "Connectivity Issues",
        items: [
          "Network connectivity",
          "Email issues",
          "User accounts",
          "Software problems",
          "Basic security issues"
        ]
      },
      {
        title: "Software Diagnostics",
        items: [
          "Application errors",
          "System performance issues",
          "Login problems",
          "Software installation",
          "System updates"
        ]
      },
      {
        title: "Configuration Assistance",
        items: [
          "Configuration problems",
          "Email issues",
          "Printer configuration",
          "Account setup",
          "Access permissions"
        ]
      }
    ],
    benefits: [
      "Faster response times",
      "Reduced downtime",
      "Convenient technical assistance",
      "Support for remote employees",
      "Reduced need for on-site visits",
      "Cost-effective IT support",
      "Support across multiple locations"
    ],
    featureListSection: {
      title: "How *Remote Support* Helps Your Business",
      subtitle: "Solve IT Problems Faster. Keep Your Business Moving.\n\nNot every IT issue requires a technician to be physically present. Remote support allows our technicians to securely access, troubleshoot, and resolve many software, system, and connectivity problems without waiting for an on-site visit.\n\nBy providing technical assistance remotely, businesses can respond to everyday IT issues faster, reduce interruptions, and keep employees productive wherever they are working.",
      features: [
        {
          number: "01",
          title: "Reduce Downtime",
          description: "Address IT Issues Before They Disrupt Your Workflow\n\nEven a small technical problem can stop an employee from completing an important task. Remote support allows suitable issues to be investigated quickly, helping reduce the time your team spends waiting for technical assistance."
        },
        {
          number: "02",
          title: "Faster Issue Resolution",
          description: "Get Technical Assistance Without Waiting for a Visit\n\nFor many software and system-related problems, remote troubleshooting can begin as soon as support is requested. Our technicians can diagnose the issue, guide users through solutions, and perform appropriate remote fixes."
        },
        {
          number: "03",
          title: "Keep Employees Productive",
          description: "Help Your Team Get Back to Work Quickly\n\nTechnical problems can pull employees away from their actual responsibilities. Remote support provides a convenient way to address many everyday issues without requiring employees to leave their workstation or wait for equipment to be transported."
        },
        {
          number: "04",
          title: "Support Remote Teams",
          description: "Provide Consistent IT Assistance Across Locations\n\nToday's teams may work from offices, homes, branch locations, or while travelling. Remote support allows your employees to receive technical assistance even when they aren't physically located at your main workplace."
        },
        {
          number: "05",
          title: "Lower Support Costs",
          description: "Resolve Suitable Problems Without an On-Site Visit\n\nNot every technical issue requires a physical visit. When a problem can be safely and effectively resolved remotely, businesses can avoid unnecessary travel, equipment transportation, and the additional time associated with an on-site service call."
        },
        {
          number: "06",
          title: "Improve IT Responsiveness",
          description: "Have a Faster Way to Respond When Problems Occur\n\nTechnology problems don't always happen at convenient times. Having access to remote technical assistance gives your business a quicker way to respond when everyday IT issues affect employees or operations."
        }
      ]
    },
    bottomSectionContent: {
      enabled: true,
      title: "Our *Remote Support* Process",
      subtitle: "Simple, Fast & Focused on Getting You Back to Work\n\nRemote IT support should be straightforward. Our structured process helps us understand the problem, investigate the cause, apply the right solution, and confirm that your system is working properly without requiring an unnecessary on-site visit.",
      steps: [
        {
          number: "01",
          title: "Connect",
          description: "Start With a Secure Remote Connection\n\nWe begin by understanding the reported issue and connecting to the affected system through an appropriate remote-support method. With the required authorization, our technician reviews the system and gathers the information needed to begin troubleshooting.\n\nWe focus on:\n\n• Understanding the reported problem\n• Identifying the affected device or user\n• Establishing an authorized remote connection\n• Reviewing system status and available information\n• Confirming the scope of the issue"
        },
        {
          number: "02",
          title: "Diagnose",
          description: "Understand What's Actually Causing the Problem\n\nOnce connected, our technician investigates the symptoms and examines relevant system settings, applications, services, and connectivity. The goal is to determine the likely root cause rather than simply treating the visible error.\n\nWe may check:\n\n• System and application behavior\n• Error messages and logs\n• Software configurations\n• Network and connectivity\n• Updates and system status\n• Recent changes that may have triggered the issue"
        },
        {
          number: "03",
          title: "Troubleshoot",
          description: "Apply the Right Solution Remotely\n\nAfter identifying the likely cause, we perform the appropriate troubleshooting steps. Depending on the issue, this may involve changing configurations, updating software, resolving application conflicts, adjusting settings, or guiding the user through specific actions.\n\nRemote troubleshooting may include:\n\n• Software configuration\n• Application troubleshooting\n• System settings\n• Updates and patches\n• Connectivity troubleshooting\n• Performance-related adjustments"
        },
        {
          number: "04",
          title: "Resolve",
          description: "Confirm the Problem Is Properly Fixed\n\nFixing the immediate error is only part of the process. After applying the solution, we test the affected system and confirm that the original problem has been resolved and that the system is functioning as expected.\n\nBefore completing support, we:\n\n• Test the affected application or system\n• Confirm normal functionality\n• Verify connectivity where relevant\n• Check that the original symptoms are gone\n• Confirm the user can return to normal work"
        },
        {
          number: "05",
          title: "Prevent",
          description: "Reduce the Chance of the Same Problem Returning\n\nWhere possible, we look beyond the immediate fix to identify factors that could cause similar issues in the future. We may recommend updates, configuration changes, maintenance actions, or other improvements that can make the environment more reliable.\n\nWe may recommend:\n\n• Software or system updates\n• Configuration improvements\n• Preventive maintenance\n• Security or access improvements\n• Better system practices\n• Additional support where required"
        }
      ]
    },
    whoWeServeHeading: "*Remote IT Support* Available for Your *Entire Team*",
    ctaTitle: "Need IT Help? We’re Just a Connection Away.",
    ctaText: "Don't let a technical issue interrupt your team's workflow. Get fast, reliable remote IT support that helps solve problems quickly and keeps your business moving.",
    ctaButton: "Get Remote Support",
    ctaButton2: "Talk to an IT Expert",
    ctaSupportingText: "Fast help. Minimal disruption. Maximum productivity."
  },

  "on-site-support": {
    id: "on-site-support",
    slug: "on-site-support",
    heroHeading: {
      start: "Expert ",
      highlight: "IT Support",
      end: ", Right Where You Need It"
    },
    heroVideo: "/videos/onsite_support_hero.mp4",
    heroDescription: "When an issue requires hands-on assistance, our on-site IT support team provides practical technical expertise directly at your workplace. From hardware problems to network infrastructure, we help resolve complex issues where remote support isn't enough.",
    overviewImage: "/images/service_overview_custom.png",
    overviewText: [
      "Not every IT problem can be solved remotely. Hardware failures, network infrastructure issues, server problems, device deployments, and complex technical environments often require an engineer to be physically present.",
      "Our On-site IT Support Services provide businesses with hands-on technical assistance at their location."
    ],
    whatWeProvideHeading: "Hands-On *IT Support* Delivered Directly to Your *Door*",
    benefitsHeading: "Why *On-Site Expertise* Makes a Difference",
    benefitsVideo: "/videos/12299107_1920_1080_30fps.mp4",
    whatWeProvide: [
      {
        title: "Hardware Troubleshooting",
        items: [
          "Desktop issues",
          "Laptop issues",
          "Server hardware",
          "Printer problems",
          "Peripheral issues",
          "Device replacement"
        ]
      },
      {
        title: "Network Support",
        items: [
          "Router installation",
          "Switch configuration",
          "Wi-Fi troubleshooting",
          "Cabling checks",
          "Network device replacement",
          "Infrastructure troubleshooting"
        ]
      },
      {
        title: "IT Installation",
        items: [
          "New workstations",
          "Servers",
          "Network equipment",
          "Printers",
          "Office IT infrastructure"
        ]
      },
      {
        title: "IT Relocation",
        items: [
          "Office technology relocation",
          "Device setup",
          "Network setup",
          "Equipment installation",
          "Infrastructure testing"
        ]
      }
    ],
    benefits: [
      "Hands-on technical expertise",
      "Faster resolution of complex issues",
      "Reduced business disruption",
      "Professional equipment installation",
      "Better infrastructure reliability",
      "Local technical assistance"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "A Simple Approach to Solving *IT Problems*",
      subtitle: "From the first assessment to the final checks, our on-site support process is designed to identify the real problem, resolve it efficiently, and make sure your technology is ready to work reliably again.",
      steps: [
        {
          number: "01",
          title: "Understand",
          description: "Start with the right context.\n\nWe begin by understanding what went wrong, when the issue started, and how it is affecting your day-to-day operations. Our technician discusses the symptoms with your team and identifies the devices, users, applications, or systems involved.\n\n• Understand the reported issue and symptoms\n• Identify affected users and equipment\n• Assess the impact on business operations\n• Review any recent hardware, software, or network changes\n• Establish the immediate priority of the problem"
        },
        {
          number: "02",
          title: "Inspect",
          description: "Look beyond the obvious.\n\nOnce on-site, our technician physically examines the affected equipment and surrounding environment. This includes checking connections, power, cables, devices, network equipment, and other physical components that may contribute to the issue.\n\n• Inspect computers, servers, printers, and peripherals\n• Check power sources, cables, ports, and connections\n• Examine routers, switches, and network equipment\n• Review physical setup and equipment placement\n• Look for signs of damage, overheating, wear, or compatibility issues"
        },
        {
          number: "03",
          title: "Diagnose",
          description: "Find the root cause.\n\nWe don't simply address the visible symptom. Our technician performs systematic troubleshooting to determine why the problem is occurring and whether other components or systems are contributing to it.\n\n• Run hardware and system checks\n• Test network and device connectivity\n• Isolate faulty components or configurations\n• Review system behavior and error messages\n• Identify the root cause of the issue\n• Determine the most practical solution"
        },
        {
          number: "04",
          title: "Resolve",
          description: "Put the right solution in place.\n\nOnce the cause is identified, we take the appropriate action to restore the affected technology. Depending on the situation, this may involve repairing hardware, replacing a component, configuring a device, resolving connectivity problems, or optimizing the existing setup.\n\n• Repair or replace faulty components\n• Configure computers, printers, routers, and switches\n• Resolve network and connectivity issues\n• Install or configure new equipment\n• Address hardware compatibility problems\n• Restore affected devices to working condition\n• Recommend replacement or upgrades when necessary"
        },
        {
          number: "05",
          title: "Verify",
          description: "Make sure everything works as it should.\n\nThe job doesn't end once the immediate problem appears to be fixed. We thoroughly test the solution to confirm that the issue has been properly resolved and that the equipment is functioning correctly in its intended environment.\n\n• Test the repaired or configured equipment\n• Verify network and device connectivity\n• Confirm peripherals and connected devices are working\n• Check that the original symptoms are resolved\n• Make sure the solution doesn't create new issues\n• Confirm the system is ready for normal business use"
        }
      ]
    },
    whoWeServeHeading: "*On-Site Experts* Ready to Support Your *Workplace*",
    ctaTitle: "Need IT Support at Your Location?",
    ctaText: "Don't let a technical problem bring your workplace to a standstill. Our on-site IT professionals are ready to diagnose issues, fix problems, install equipment, and keep your business technology running reliably.",
    ctaButton: "Request On-Site Support",
    ctaButton2: "Talk to an IT Expert",
    ctaSupportingText: "On-site expertise. Faster fixes. Smoother business operations.",
    featureListSection: {
      title: "How *On-Site Support* Helps Your Business",
      subtitle: "Keep Your Business Moving When IT Problems Get in the Way\n\nIT issues can quickly turn into lost time, frustrated employees, and interrupted business operations. On-site support brings technical expertise directly to your workplace, allowing problems to be assessed and resolved where they actually occur.\n\nWhether it's a faulty workstation, network issue, printer failure, hardware problem, or infrastructure-related issue, our technicians provide hands-on assistance to get your workplace back on track.",
      features: [
        {
          number: "01",
          title: "Minimize Downtime",
          description: "Get critical IT issues resolved before they disrupt your workflow.\n\nA malfunctioning computer, network device, printer, or server can bring everyday work to a standstill. Our technicians diagnose and address issues directly at your location, helping reduce unnecessary downtime and keeping your team productive."
        },
        {
          number: "02",
          title: "Faster Hands-On Resolution",
          description: "Get technical problems handled directly at your workplace.\n\nSome problems require more than remote troubleshooting. Our technicians can physically inspect equipment, test components, replace faulty parts, configure devices, and troubleshoot infrastructure without relying entirely on remote access."
        },
        {
          number: "03",
          title: "Reduce Business Disruption",
          description: "Solve problems without sending your equipment away.\n\nTransporting IT equipment to a repair center can take time and may interrupt your employees' work. With on-site assistance, many issues can be investigated and resolved without removing the equipment from your workplace.\n\nThis means less downtime, fewer logistical challenges, and a smoother support experience for your team."
        },
        {
          number: "04",
          title: "Improve IT Reliability",
          description: "Fix recurring problems before they become major failures.\n\nOn-site support isn't only about fixing what's broken. Physical inspections can reveal loose connections, aging hardware, overheating, configuration problems, or other warning signs that may cause bigger issues later."
        },
        {
          number: "05",
          title: "Keep Employees Productive",
          description: "Give your employees reliable technology to work with.\n\nYour employees depend on computers, monitors, printers, Wi-Fi, and other technology every day. When these tools aren't working properly, productivity suffers.\n\nOur on-site technicians help keep essential workplace technology operational so your team can focus on their actual work instead of dealing with technical problems."
        },
        {
          number: "06",
          title: "Handle Complex IT Issues",
          description: "Get expert assistance when remote support isn't enough.\n\nSome technical problems require physical access to equipment, cables, network infrastructure, or other components. Our technicians can work directly within your environment to investigate complex issues and implement the appropriate solution."
        }
      ]
    }
  },

  "server-and-storage": {
    id: "server-and-storage",
    slug: "server-and-storage",
    heroHeading: {
      start: "Resilient ",
      highlight: "Server & Storage",
      end: " Infrastructure for Business Continuity"
    },
    heroDescription: "Design, commission, and maintain dependable server rooms, Active Directory domains, shared file systems, virtualization clusters, and resilient local or tape backup repositories built for continuous uptime.",
    overviewHeading: "Dependable Compute and Storage at the *Core of Your Operations*.",
    overviewSubtitle: "Structured server architecture, centralized identity, and verified backup recovery.",
    overviewText: [
      "Your servers, directory services, and shared storage arrays anchor every database, accounting application, and user login across your company. Misconfigured permissions, unmonitored RAID arrays, or untested backups can expose critical business records to prolonged downtime.",
      "Our Server & Storage practice covers the full lifecycle from physical server installation and Windows Server hardening to virtualization, NAS and SAN storage expansion, and air-gapped LTO tape libraries."
    ],
    whatWeProvideHeading: "Complete *Server & Storage* Capabilities",
    benefitsHeading: "Why Businesses Trust Our *Server & Storage* Engineering",
    whatWeProvide: [
      {
        title: "Core Server Roles",
        items: [
          "Server Installation",
          "Windows Server",
          "Active Directory",
          "Domain Controller"
        ]
      },
      {
        title: "Storage & File Sharing",
        items: [
          "File Server",
          "NAS Deployment",
          "Enterprise Storage",
          "Permission Governance"
        ]
      },
      {
        title: "Virtualization",
        items: [
          "Hyper-V & VMware",
          "P2V Consolidation",
          "Resource Tuning",
          "Host Failover Readiness"
        ]
      },
      {
        title: "Backup & Archiving",
        items: [
          "Backup Server",
          "3-2-1 Backup Policies",
          "Tape Drive & Library",
          "Restore Verification"
        ]
      }
    ],
    benefits: [
      "High-availability authentication and directory health",
      "Clean NTFS permissions and structured shared drives",
      "Higher hardware utilization through virtualization",
      "Ransomware-resilient local and air-gapped backups",
      "Proactive RAID, thermal, and drive-health alerting",
      "Documented server builds and recovery runbooks"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Our *Server & Storage* Delivery Process",
      subtitle: "From workload sizing to verified restore drills, we build server infrastructure that remains clean, predictable, and easy to maintain.",
      steps: [
        {
          number: "01",
          title: "Assess & Size",
          description: "Measure compute, memory, IOPS, and retention needs.\n\nWe review current workloads, user concurrency, growth projections, and recovery time objectives before specifying server and storage architecture."
        },
        {
          number: "02",
          title: "Build & Harden",
          description: "Commission hardware, RAID, and directory services cleanly.\n\nWe configure out-of-band management, hardware RAID, Windows Server or hypervisor hosts, Active Directory replication, and strict access controls."
        },
        {
          number: "03",
          title: "Protect & Verify",
          description: "Validate backups and storage resilience.\n\nWe implement automated backup servers, NAS snapshots, and LTO tape schedules, then verify recoverability with documented restore tests."
        }
      ]
    },
    ctaTitle: "Ready to Strengthen Your Server & Storage Environment?",
    ctaText: "Talk to our infrastructure engineers about new server builds, virtualization consolidation, NAS expansion, or reliable backup recovery.",
    ctaButton: "Book a Server Consultation",
    ctaButton2: "Explore All Services",
    ctaSupportingText: "Stable compute. Protected storage. Verified recovery."
  },

  "it-infrastructure-projects": {
    id: "it-infrastructure-projects",
    slug: "it-infrastructure-projects",
    heroHeading: {
      start: "Turnkey ",
      highlight: "IT Infrastructure Projects",
      end: " Delivered On Time"
    },
    heroDescription: "Plan and execute new office IT setups, zero-disruption office relocations, dedicated server rooms, enterprise Wi-Fi rollouts, CCTV, firewall deployments, data center racks, and boardroom AV under one accountable engineering team.",
    overviewHeading: "From Bare Shell to *Day-One Operational Readiness*.",
    overviewSubtitle: "Structured project execution across cabling, networking, surveillance, server rooms, and AV.",
    overviewText: [
      "Opening a new office, moving headquarters, or upgrading multi-floor infrastructure requires tight coordination across ISPs, interior contractors, electrical teams, and hardware vendors. Fragmented contractors lead to missed deadlines and undocumented wiring.",
      "Our IT Infrastructure Projects team owns every milestone from floorplan port mapping and structured cabling to firewall cutover, CCTV NVR commissioning, and boardroom AV testing."
    ],
    whatWeProvideHeading: "End-to-End *Project Execution* Across Every Layer",
    benefitsHeading: "How Structured *Infrastructure Delivery* Protects Your Timeline",
    whatWeProvide: [
      {
        title: "Workplace Build & Moves",
        items: [
          "New Office IT Setup",
          "Office Relocation",
          "Desk & Rack Commissioning",
          "ISP Cutover Coordination"
        ]
      },
      {
        title: "Network & Security Edge",
        items: [
          "Network Setup",
          "Wi-Fi Deployment",
          "Firewall Deployment",
          "VLAN & Routing Design"
        ]
      },
      {
        title: "Core Rooms & Data Centers",
        items: [
          "Server Room Build-outs",
          "Data Center Solutions",
          "Rack & PDU Organization",
          "Environmental Monitoring"
        ]
      },
      {
        title: "Surveillance & Collaboration",
        items: [
          "CCTV Infrastructure",
          "NVR Storage Sizing",
          "AV Solutions",
          "Conferencing Room Setup"
        ]
      }
    ],
    benefits: [
      "Single accountable team from survey to handover",
      "Weekend and off-hours relocations that protect uptime",
      "Laser-labeled patch panels and as-built documentation",
      "Clean separation of corporate, guest, CCTV, and AV traffic",
      "Verified RF coverage and throughput before staff move in",
      "Predictable milestone tracking and hardware BOM accuracy"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Our *Infrastructure Project* Methodology",
      subtitle: "Disciplined engineering stages eliminate last-minute move-in surprises and deliver maintainable, documented offices.",
      steps: [
        {
          number: "01",
          title: "Survey & Design",
          description: "Map every port, access point, camera, and rack before cabling begins.\n\nWe inspect floorplans, electrical pathways, and ISP entry points to produce a complete bill of materials and deployment schedule."
        },
        {
          number: "02",
          title: "Build & Stage",
          description: "Install structured cabling, racks, firewalls, and AV cleanly.\n\nWe pre-configure switches, firewalls, and access points off-site, then execute tidy physical installation and termination."
        },
        {
          number: "03",
          title: "Test & Handover",
          description: "Verify every link, camera feed, and conference room before launch.\n\nWe run speed, failover, and coverage checks, deliver complete port maps, and provide day-one floor support."
        }
      ]
    },
    ctaTitle: "Planning an Office Build-Out or Relocation?",
    ctaText: "Share your floorplan and target move-in date with our project engineers for a clear scope, BOM, and execution plan.",
    ctaButton: "Plan Your IT Project",
    ctaButton2: "Talk to a Project Lead",
    ctaSupportingText: "Clean cabling. Reliable networks. On-schedule handovers."
  },

  "hardware-solutions": {
    id: "hardware-solutions",
    slug: "hardware-solutions",
    heroHeading: {
      start: "Genuine Enterprise ",
      highlight: "Hardware Solutions",
      end: " Built to Last"
    },
    heroDescription: "Source, configure, and deploy commercial laptops, desktops, enterprise servers, ergonomic monitors, UPS systems, networking hardware, storage arrays, and genuine accessories matched precisely to your business workloads.",
    overviewHeading: "The Right Hardware, *Properly Sized and Ready to Work*.",
    overviewSubtitle: "Commercial reliability, OEM warranty alignment, and pre-deployment configuration.",
    overviewText: [
      "Buying mismatched consumer hardware or unverified components creates recurring bottlenecks, warranty headaches, and premature device replacements. Every department has distinct compute, memory, display, and power requirements.",
      "Our Hardware Solutions team helps you select authentic business-grade equipment across leading OEMs, pre-images devices to your standards, and supports warranty and lifecycle planning."
    ],
    whatWeProvideHeading: "Business-Grade *Hardware* Across Every Desk and Rack",
    benefitsHeading: "Why Companies Source *IT Hardware* Through Us",
    whatWeProvide: [
      {
        title: "End-User Computing",
        items: [
          "Commercial Laptops",
          "Office & Tower Desktops",
          "Ergonomic Monitors",
          "Docks & Accessories"
        ]
      },
      {
        title: "Compute & Storage",
        items: [
          "Rack & Tower Servers",
          "NAS & SAN Storage",
          "Enterprise Drives",
          "RAID & Memory Upgrades"
        ]
      },
      {
        title: "Network & Power",
        items: [
          "Networking Equipment",
          "Managed Switches & APs",
          "Desktop & Rack UPS",
          "Surge & PDU Protection"
        ]
      },
      {
        title: "Deployment Readiness",
        items: [
          "Workload Sizing",
          "Pre-Deployment Imaging",
          "Asset Tagging",
          "OEM Warranty Alignment"
        ]
      }
    ],
    benefits: [
      "Eliminate guesswork with workload-matched specifications",
      "Genuine commercial-series hardware with full OEM warranties",
      "Standardized configurations across teams for easier support",
      "Pre-imaged and asset-tagged delivery ready for immediate use",
      "Compatible optics, docks, and cables bundled cleanly",
      "Longer equipment lifespan and predictable refresh planning"
    ],
    ctaTitle: "Need Help Sizing or Sourcing Business Hardware?",
    ctaText: "Tell us about your team roles, server workloads, or office expansion and get an accurate, transparent hardware recommendation.",
    ctaButton: "Request Hardware Quote",
    ctaButton2: "Talk to a Specialist",
    ctaSupportingText: "Authentic gear. Accurate sizing. Ready on arrival."
  },

  "it-equipment-rental": {
    id: "it-equipment-rental",
    slug: "it-equipment-rental",
    heroHeading: {
      start: "Flexible ",
      highlight: "IT Equipment Rental",
      end: " Without Capital Lock-Up"
    },
    heroDescription: "Scale computing power on demand with tested, ready-to-deploy laptops, desktops, high-RAM engineering workstations, enterprise servers, and crisp business monitors on flexible short-term or long-term rental plans.",
    overviewHeading: "Scale Your Fleet Instantly, *Pay Only for What You Use*.",
    overviewSubtitle: "Tested commercial hardware with rapid swap support included.",
    overviewText: [
      "Short-term projects, seasonal staffing surges, training workshops, audits, and hardware lead-time delays should never stall business execution or force heavy upfront capital purchases.",
      "Our IT Equipment Rental fleet delivers uniform, pre-tested business laptops, desktop bundles, GPU workstations, servers, and monitors directly to your site with maintenance coverage included."
    ],
    whatWeProvideHeading: "Ready-to-Deploy *Rental Hardware* for Any Timeline",
    benefitsHeading: "Advantages of *Flexible IT Rentals*",
    whatWeProvide: [
      {
        title: "Mobility & Desk Fleets",
        items: [
          "Laptop Rental",
          "Desktop Rental",
          "Monitor Rental",
          "Pre-Loaded OS & Apps"
        ]
      },
      {
        title: "High-Performance Compute",
        items: [
          "Workstation Rental",
          "CAD & GPU Systems",
          "Server Rental",
          "Migration Swing Hardware"
        ]
      },
      {
        title: "Deployment & Logistics",
        items: [
          "Uniform Matched Batches",
          "Doorstep Delivery",
          "On-Site Setup Options",
          "Scheduled Collection"
        ]
      },
      {
        title: "Reliability Included",
        items: [
          "Pre-Dispatch QA Testing",
          "Rapid Swap Guarantee",
          "Flexible Extensions",
          "Weekly to Multi-Quarter Terms"
        ]
      }
    ],
    benefits: [
      "Preserve working capital during projects and hiring surges",
      "Uniform hardware batches ready for training and assessments",
      "Zero maintenance burden with rapid swap-out coverage",
      "Fast turnaround for urgent audit, event, or DR needs",
      "Scale quantities up or down smoothly as projects evolve",
      "Access specialized GPU workstations without permanent purchase"
    ],
    ctaTitle: "Need Laptops, Workstations, or Servers on Rent?",
    ctaText: "Share your required specifications, quantity, and rental duration to receive fast availability and pricing.",
    ctaButton: "Request Rental Fleet",
    ctaButton2: "Contact Rental Desk",
    ctaSupportingText: "Zero capex. Tested fleets. Rapid replacement support."
  },

  "peripherals-and-accessories": {
    id: "peripherals-and-accessories",
    slug: "peripherals-and-accessories",
    heroHeading: {
      start: "Peripherals and ",
      highlight: "Accessories",
      end: " (Coming Soon)"
    },
    heroDescription: "Our dedicated supply catalog for SSD and RAM upgrades, replacement monitors, genuine laptop batteries, power adaptors, LCD panels, keyboards and mice, headsets, LTO tape cartridges, and barcode labels is launching soon.",
    overviewHeading: "Genuine Parts, Upgrades, and Consumables, *Launching Soon*.",
    overviewSubtitle: "Coming Soon: Dedicated ordering for compatible spares, upgrades, and IT consumables.",
    overviewText: [
      "We are finalizing our dedicated Peripherals and Accessories catalog so businesses can source verified replacement parts, workstation memory and SSD upgrades, ergonomic desk peripherals, and specialized tape and barcode consumables from a single trusted catalog.",
      "While this standalone category is currently marked Coming Soon for direct self-service ordering, existing managed support and hardware clients can inquire with our team for urgent part compatibility checks."
    ],
    whatWeProvideHeading: "Upcoming *Peripherals & Spares* Catalog",
    benefitsHeading: "What Our Upcoming *Accessories Line* Will Deliver",
    whatWeProvide: [
      {
        title: "System Upgrades & Displays",
        items: [
          "SSD/ RAM Modules",
          "Office Monitors",
          "Replacement LCD Screens",
          "Compatibility Verification"
        ]
      },
      {
        title: "Power & Mobility Spares",
        items: [
          "Genuine Laptop Batteries",
          "OEM Power Adaptors",
          "USB-C & Barrel Chargers",
          "Travel Replacement Kits"
        ]
      },
      {
        title: "Desk & Audio Peripherals",
        items: [
          "Key Board & Mice Combos",
          "Noise-Canceling Headsets",
          "Webcams & Speakerphones",
          "Ergonomic Replacements"
        ]
      },
      {
        title: "Archive & Warehouse Media",
        items: [
          "LTO Tape Cartridges",
          "Barcode Labels & Ribbons",
          "Serialized Asset Tags",
          "Cleaning Cartridges"
        ]
      }
    ],
    benefits: [
      "Part-number verified compatibility before dispatch",
      "Authentic OEM batteries, chargers, and display panels",
      "Extend laptop and desktop lifespan with SSD/RAM kits",
      "Reliable stock planning for LTO tapes and thermal labels",
      "Unified billing alongside your ongoing IT services"
    ],
    ctaTitle: "Interested in Upcoming Peripherals & Spare Parts?",
    ctaText: "Leave an inquiry with your device models or consumable volumes and our team will notify you as soon as this catalog opens.",
    ctaButton: "Register Your Interest",
    ctaButton2: "View Available Services",
    ctaSupportingText: "Verified parts. Genuine consumables. Launching soon."
  },

  "printer-solution": {
    id: "printer-solution",
    slug: "printer-solution",
    heroHeading: {
      start: "Reliable ",
      highlight: "Printer Solution",
      end: " for Uninterrupted Offices"
    },
    heroDescription: "Keep office, departmental, and warehouse printing running smoothly with professional printer setup, centralized shared print queues, preventive Annual Maintenance Contracts (AMC), and authentic toner and fault resolution.",
    overviewHeading: "Predictable Printing Without *Queue Bottlenecks or Downtime*.",
    overviewSubtitle: "End-to-end fleet deployment, shared print governance, preventive AMC, and genuine consumables.",
    overviewText: [
      "Offline network printers, broken scan-to-folder paths, recurring paper jams, and empty toner cartridges slow down billing, HR, and logistics teams every day. Ad-hoc repairs rarely fix the root cause.",
      "Our Printer Solution practice standardizes your print environment with static IP reservations, centralized print server queues, scheduled preventive AMC servicing, and dependable OEM consumables."
    ],
    whatWeProvideHeading: "Complete *Print Fleet* Management",
    benefitsHeading: "How Our *Printer Solution* Cuts Daily Friction",
    whatWeProvide: [
      {
        title: "Fleet Deployment",
        items: [
          "Office & Enterprise Setup",
          "Scan-to-Email & SMB",
          "Duplex & Policy Defaults",
          "Thermal & Label Printers"
        ]
      },
      {
        title: "Network Print Governance",
        items: [
          "Shared Print Servers",
          "Static IP Reservations",
          "GPO Auto-Mapping",
          "Driver Standardization"
        ]
      },
      {
        title: "Maintenance & AMC",
        items: [
          "Quarterly Preventive Care",
          "Roller & Fuser Checks",
          "Priority Jam & Error Fixes",
          "Annual Maintenance Contracts"
        ]
      },
      {
        title: "Consumables & Repairs",
        items: [
          "Genuine Toners & Drums",
          "Buffer Stock Planning",
          "Print Quality Diagnostics",
          "Spooler Crash Recovery"
        ]
      }
    ],
    benefits: [
      "Eliminate recurring offline printer and IP conflict tickets",
      "Automatic printer mapping for new employee workstations",
      "Lower wear-and-tear breakdowns via preventive AMC visits",
      "Crisp, consistent output with genuine OEM toners and drums",
      "Reliable scan-to-folder and scan-to-email workflows",
      "Fast priority support for billing and warehouse print desks"
    ],
    ctaTitle: "Tired of Daily Printer Jams and Offline Queues?",
    ctaText: "Speak with our team about standardizing your office printers, setting up shared print queues, or starting a preventive AMC.",
    ctaButton: "Get Printer Support",
    ctaButton2: "Explore AMC Options",
    ctaSupportingText: "Clean queues. Preventive care. Reliable output."
  },

  "business-consulting": {
    id: "business-consulting",
    slug: "business-consulting",
    heroHeading: {
      start: "Practical ",
      highlight: "Business Consulting",
      end: " for Measurable Performance"
    },
    heroDescription: "Consultancy for us is the practice of helping organizations improve their performance through the analysis of existing problems and executing development plans.",
    overviewHeading: "From Root-Cause Diagnosis to *Executed Development Plans*.",
    overviewSubtitle: "Consultancy for us is the practice of helping organizations improve their performance through the analysis of existing problems and executing development plans.",
    overviewText: [
      "Consultancy for us is the practice of helping organizations improve their performance through the analysis of existing problems and executing development plans. Rather than delivering generic slide decks, we examine how your systems, processes, and technology investments actually operate today.",
      "Our consultants combine IT performance analysis, candid problem diagnosis, phased strategic roadmaps, infrastructure growth advisory, and hands-on process execution so your organization achieves lasting operational improvements."
    ],
    whatWeProvideHeading: "Focused *Advisory & Execution* Capabilities",
    benefitsHeading: "How Structured *Business Consulting* Drives Results",
    whatWeProvide: [
      {
        title: "Diagnostic Clarity",
        items: [
          "IT Performance Analysis",
          "Existing Problem Diagnosis",
          "Spend & Vendor Audits",
          "Bottleneck Identification"
        ]
      },
      {
        title: "Strategic Planning",
        items: [
          "Strategic Development Plans",
          "Phased IT Roadmaps",
          "Budget & Refresh Forecasts",
          "Risk Prioritization"
        ]
      },
      {
        title: "Growth Architecture",
        items: [
          "Infrastructure & Growth Advisory",
          "Cloud vs On-Premise Decisions",
          "Multi-Site Scaling Readiness",
          "Continuity & Resilience Design"
        ]
      },
      {
        title: "Execution Discipline",
        items: [
          "Process Execution & Optimization",
          "SOP Standardization",
          "Implementation Oversight",
          "Measurable KPI Validation"
        ]
      }
    ],
    benefits: [
      "Pinpoint root causes of chronic operational and IT friction",
      "Eliminate redundant software licenses and wasted vendor spend",
      "Align technology investments directly with business milestones",
      "Execute realistic development plans with accountable oversight",
      "Standardize onboarding, support, and security procedures",
      "Scale smoothly across new teams, tools, and branch offices"
    ],
    bottomSectionContent: {
      enabled: true,
      title: "Our *Consulting* Engagement Cycle",
      subtitle: "Consultancy for us is the practice of helping organizations improve their performance through the analysis of existing problems and executing development plans.",
      steps: [
        {
          number: "01",
          title: "Analyze & Diagnose",
          description: "Investigate existing problems, workflows, and IT performance objectively.\n\nWe review infrastructure telemetry, recurring ticket patterns, software spend, and stakeholder pain points to uncover true root causes."
        },
        {
          number: "02",
          title: "Plan Development",
          description: "Build a practical, prioritized development plan matched to your goals.\n\nWe sequence corrective actions and growth initiatives into realistic phases with clear budgets, owners, and measurable outcomes."
        },
        {
          number: "03",
          title: "Execute & Optimize",
          description: "Turn strategy into day-to-day operational improvements.\n\nWe guide implementation, establish repeatable SOPs, verify KPI improvements, and refine processes as your organization grows."
        }
      ]
    },
    ctaTitle: "Ready to Solve Chronic Bottlenecks and Execute a Clear Plan?",
    ctaText: "Schedule a discovery conversation with our consulting team to evaluate your existing challenges and map a practical development plan.",
    ctaButton: "Book a Consulting Session",
    ctaButton2: "Explore All Services",
    ctaSupportingText: "Candid diagnosis. Actionable plans. Executed results."
  }
};
