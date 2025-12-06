"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Footer from "../components/Dashboard/Footer";

interface Topic {
  name: string;
  content: string;
}

interface ActiveTopic {
  category: string;
  topic: Topic;
}

interface SearchResult {
  type: "FAQ" | "Help Topic";
  question: string;
  answer: string;
  category?: string;
}


export default function HelpPage() {
  // State declarations
  const [activeTopic, setActiveTopic] = useState<ActiveTopic | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // FAQ data
  const faqs = [
    {
      question: "How do I create an account?",
      answer:
        "To create an account, click on the 'Sign Up' button at the top right corner of the page. You'll need to provide your name, email address, phone number, and create a password. After submitting, you'll receive a verification code via SMS to complete your registration.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "Trust Sell accepts various payment methods including credit/debit cards (Visa, MasterCard), JazzCash, EasyPaisa, bank transfers, and cash on delivery for eligible items. All payments are processed securely through our encrypted payment gateway.",
    },
    {
      question: "How do I list an item for sale?",
      answer:
        "To sell an item: 1) Click 'Sell Now' on the top navigation, 2) Select the appropriate category, 3) Add clear photos of your item, 4) Fill in all details including price and condition, 5) Set your location, and 6) Publish your listing. Your item will be live immediately after moderation.",
    },
    {
      question: "What if I receive a damaged item?",
      answer:
        "If you receive a damaged item, please contact the seller immediately through our messaging system. If unresolved within 48 hours, open a dispute through our Resolution Center. Provide photos of the damage and we'll mediate to find a fair solution, which may include return/refund.",
    },
    {
      question: "How do I contact a seller?",
      answer:
        "You can contact sellers by: 1) Clicking 'Contact Seller' on any listing, 2) Sending a message through the item page, or 3) Calling the seller if they've provided a contact number. All communications should stay within Trust Sell for your protection.",
    },
    {
      question: "What are the seller fees?",
      answer:
        "Trust Sell charges a 5% commission fee only when your item sells. There are no listing fees. For premium promoted listings, we offer optional advertising packages starting from Rs. 200 per listing. Payment processing fees may apply depending on the payment method used.",
    },
  ];

  // Help categories and topics
  const helpCategories = [
    {
      title: "Buying Help",
      topics: [
        {
          name: "Finding Products",
          content:
            "Use our search bar with filters for location, price range, and condition. Save searches to get notifications when new matching items are listed. Browse our daily deals section for special offers.",
        },
        {
          name: "Making Payments",
          content:
            "All payments are processed securely. For cash transactions, meet in safe public locations. Digital payments are recommended for buyer protection. Never share your banking details directly with sellers.",
        },
        {
          name: "Returns & Refunds",
          content:
            "Returns are accepted within 7 days for defective items. Contact the seller first to resolve issues. If unsatisfied, open a dispute within 48 hours of delivery. Refunds are processed to your original payment method.",
        },
        {
          name: "Buyer Protection",
          content:
            "Our Buyer Protection covers you when: 1) Item is significantly not as described, 2) Item never arrives, 3) Item is damaged during shipping. Always keep communication and transactions within Trust Sell for eligibility.",
        },
      ],
    },
    {
      title: "Selling Help",
      topics: [
        {
          name: "Creating Listings",
          content:
            "For best results: 1) Take clear, well-lit photos from multiple angles, 2) Write detailed descriptions including any flaws, 3) Set competitive prices by checking similar items, 4) Include keywords buyers might search for.",
        },
        {
          name: "Managing Orders",
          content:
            "You'll receive notifications for new orders. Pack items securely and ship within 3 business days. Update tracking information promptly. Communicate with buyers about any delays. After delivery, funds will be released to your account.",
        },
        {
          name: "Shipping Options",
          content:
            "You can arrange your own shipping or use our partnered courier services with discounted rates. For large items, specify 'pickup only'. Always get delivery confirmation for high-value items.",
        },
        {
          name: "Seller Fees",
          content:
            "We charge 5% commission on sold items only. No hidden fees. Payment processing fees may apply (1.5% for credit cards, 1% for bank transfer). Withdraw funds to your bank account with a small transfer fee.",
        },
      ],
    },
    {
      title: "Account Help",
      topics: [
        {
          name: "Registration",
          content:
            "Sign up with your mobile number for verification. You can add email later. Profile completion increases trust - add a photo and verify your CNIC for seller accounts. Use strong passwords and enable 2FA for security.",
        },
        {
          name: "Login Issues",
          content:
            "If you can't login: 1) Reset password using SMS verification, 2) Clear browser cache, 3) Try alternate login methods. Still having trouble? Contact our support team with your registered phone number.",
        },
        {
          name: "Profile Settings",
          content:
            "Update your profile photo, contact information, and notification preferences in Account Settings. Set your location for local results. Manage connected social accounts and payment methods securely.",
        },
        {
          name: "Security",
          content:
            "We recommend: 1) Unique password, 2) Two-factor authentication, 3) Regular password changes, 4) Not sharing login details, 5) Logging out from shared devices. Report suspicious activity immediately.",
        },
      ],
    },
    {
      title: "Safety Tips",
      topics: [
        {
          name: "Avoiding Scams",
          content:
            "Watch for: 1) Deals too good to be true, 2) Requests to pay outside Trust Sell, 3) Sellers avoiding meetups, 4) Pressure to act quickly. Verify seller ratings. Meet in daylight in public places for transactions.",
        },
        {
          name: "Secure Payments",
          content:
            "Always use Trust Sell's payment system for protection. Avoid direct bank transfers to sellers. For cash transactions, meet at safe locations and verify items before paying. Keep records of all transactions.",
        },
        {
          name: "Meetup Safety",
          content:
            "1) Meet in busy public places, 2) Bring a friend if possible, 3) Inform someone about your meeting, 4) Check items thoroughly before payment, 5) Avoid carrying large amounts of cash, 6) Trust your instincts.",
        },
        {
          name: "Reporting Issues",
          content:
            "Report suspicious listings, messages, or users immediately through our reporting system. Provide screenshots and details. For urgent safety concerns, contact local authorities first, then notify our support team.",
        },
      ],
    },
  ];

  // Handle search input change and update search results (when query length > 2)
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    if (query.length > 2) {
      const results: SearchResult[] = [];

      // Search in FAQs
      faqs.forEach((item) => {
        if (item.question.toLowerCase().includes(query)) {
          results.push({
            type: "FAQ",
            question: item.question,
            answer: item.answer,
          });
        }
      });

      // Search in help topics
      helpCategories.forEach((category) => {
        category.topics.forEach((topic) => {
          if (topic.name.toLowerCase().includes(query)) {
            results.push({
              type: "Help Topic",
              category: category.title,
              question: topic.name,
              answer: topic.content,
            });
          }
        });
      });

      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  // Handle topic click to view topic details
  const handleTopicClick = (categoryIndex: number, topicIndex: number) => {
    setActiveTopic({
      category: helpCategories[categoryIndex].title,
      topic: helpCategories[categoryIndex].topics[topicIndex],
    });
  };

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Help Center</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find answers to common questions or contact our support team.
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="relative">
          <input
            type="text"
            placeholder="Search help articles (type at least 3 characters)..."
            className="w-full px-6 py-4 border rounded-full pl-14 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={searchQuery}
            onChange={handleSearch}
          />
          <svg
            className="absolute left-5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {searchQuery.length > 2 && (
          <div className="mt-4 bg-white p-4 rounded-lg shadow-lg">
            {searchResults.length > 0 ? (
              <>
                <h3 className="font-bold mb-2">
                   {`Search Results for "${searchQuery}"`}
                </h3>
                <div className="space-y-4">
                  {searchResults.map((result, index) => (
                    <div key={index} className="border-b pb-2">
                      <h4 className="font-semibold">
                        {result.type}: {result.question}
                        {result.category && ` (${result.category})`}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {result.answer.substring(0, 150)}...
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p>
                  {`No results found for "${searchQuery}". Try different keywords or browse our help categories below.`}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Help Categories & FAQ Section */}
      {!activeTopic ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {helpCategories.map((category, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <h2 className="text-xl font-bold mb-4">{category.title}</h2>
                <ul className="space-y-3">
                  {category.topics.map((topic, topicIndex) => (
                    <li
                      key={topicIndex}
                      className="flex items-center text-blue-600 hover:text-blue-800 cursor-pointer"
                      onClick={() => handleTopicClick(index, topicIndex)}
                    >
                      <ChevronRight className="w-4 h-4 mr-2" />
                      <span className="hover:underline">{topic.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b pb-4">
                    <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="mb-16 bg-white p-8 rounded-xl shadow-sm">
          <button
            onClick={() => setActiveTopic(null)}
            className="flex items-center text-blue-600 mb-6"
          >
            <ChevronRight className="w-4 h-4 mr-1 transform rotate-180" />
            Back to Help Center
          </button>

          <h2 className="text-2xl font-bold mb-2">{activeTopic.topic.name}</h2>
          <p className="text-gray-500 mb-6">{activeTopic.category}</p>

          <div className="prose max-w-none">
            <p className="text-gray-700">{activeTopic.topic.content}</p>
          </div>

          <div className="mt-8 pt-6 border-t">
            <h3 className="font-bold mb-3">Related Topics</h3>
            <div className="flex flex-wrap gap-2">
              {helpCategories
                .find((cat) => cat.title === activeTopic.category)
                ?.topics.filter(
                  (topic) => topic.name !== activeTopic.topic.name
                )
                .map((topic, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-sm cursor-pointer"
                    onClick={() =>
                      handleTopicClick(
                        helpCategories.findIndex(
                          (cat) => cat.title === activeTopic.category
                        ),
                        helpCategories
                          .find((cat) => cat.title === activeTopic.category)
                          ?.topics.findIndex((t) => t.name === topic.name) ?? 0
                      )
                    }
                  >
                    {topic.name}
                  </span>
                ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 rounded-2xl p-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our customer support team is available 24/7 to assist you with any
            questions or issues.
          </p>
          <div className="flex justify-center">
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
