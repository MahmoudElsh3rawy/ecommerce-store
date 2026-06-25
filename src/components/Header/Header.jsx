import { Fragment, useState } from "react";
import { Dialog, Popover, Tab, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  ShoppingCartIcon,
  HeartIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import logo from "../../assets/img/Logo.png";
import { useNavigate } from "react-router-dom";

const navigation = {
  // categories: [
  //   {
  //     id: "women",
  //     name: "Women",
  //     featured: [
  //       {
  //         name: "New Arrivals",
  //         href: "#",
  //         imageSrc:
  //           "https://tailwindui.com/img/ecommerce-images/mega-menu-category-01.jpg",
  //         imageAlt:
  //           "Models sitting back to back, wearing Basic Tee in black and bone.",
  //       },
  //       {
  //         name: "Basic Tees",
  //         href: "#",
  //         imageSrc:
  //           "https://tailwindui.com/img/ecommerce-images/mega-menu-category-02.jpg",
  //         imageAlt:
  //           "Close up of Basic Tee fall bundle with off-white, ochre, olive, and black tees.",
  //       },
  //     ],
  //     sections: [
  //       {
  //         id: "clothing",
  //         name: "Clothing",
  //         items: [
  //           { name: "Tops", href: "#" },
  //           { name: "Dresses", href: "#" },
  //           { name: "Pants", href: "#" },
  //           { name: "Denim", href: "#" },
  //           { name: "Sweaters", href: "#" },
  //           { name: "T-Shirts", href: "#" },
  //           { name: "Jackets", href: "#" },
  //           { name: "Activewear", href: "#" },
  //           { name: "Browse All", href: "#" },
  //         ],
  //       },
  //       {
  //         id: "accessories",
  //         name: "Accessories",
  //         items: [
  //           { name: "Watches", href: "#" },
  //           { name: "Wallets", href: "#" },
  //           { name: "Bags", href: "#" },
  //           { name: "Sunglasses", href: "#" },
  //           { name: "Hats", href: "#" },
  //           { name: "Belts", href: "#" },
  //         ],
  //       },
  //       {
  //         id: "brands",
  //         name: "Brands",
  //         items: [
  //           { name: "Full Nelson", href: "#" },
  //           { name: "My Way", href: "#" },
  //           { name: "Re-Arranged", href: "#" },
  //           { name: "Counterfeit", href: "#" },
  //           { name: "Significant Other", href: "#" },
  //         ],
  //       },
  //     ],
  //   },
  //   {
  //     id: "men",
  //     name: "Men",
  //     featured: [
  //       {
  //         name: "New Arrivals",
  //         href: "#",
  //         imageSrc:
  //           "https://tailwindui.com/img/ecommerce-images/product-page-04-detail-product-shot-01.jpg",
  //         imageAlt:
  //           "Drawstring top with elastic loop closure and textured interior padding.",
  //       },
  //       {
  //         name: "Artwork Tees",
  //         href: "#",
  //         imageSrc:
  //           "https://tailwindui.com/img/ecommerce-images/category-page-02-image-card-06.jpg",
  //         imageAlt:
  //           "Three shirts in gray, white, and blue arranged on table with same line drawing of hands and shapes overlapping on front of shirt.",
  //       },
  //     ],
  //     sections: [
  //       {
  //         id: "clothing",
  //         name: "Clothing",
  //         items: [
  //           { name: "Tops", href: "#" },
  //           { name: "Pants", href: "#" },
  //           { name: "Sweaters", href: "#" },
  //           { name: "T-Shirts", href: "#" },
  //           { name: "Jackets", href: "#" },
  //           { name: "Activewear", href: "#" },
  //           { name: "Browse All", href: "#" },
  //         ],
  //       },
  //       {
  //         id: "accessories",
  //         name: "Accessories",
  //         items: [
  //           { name: "Watches", href: "#" },
  //           { name: "Wallets", href: "#" },
  //           { name: "Bags", href: "#" },
  //           { name: "Sunglasses", href: "#" },
  //           { name: "Hats", href: "#" },
  //           { name: "Belts", href: "#" },
  //         ],
  //       },
  //       {
  //         id: "brands",
  //         name: "Brands",
  //         items: [
  //           { name: "Re-Arranged", href: "#" },
  //           { name: "Counterfeit", href: "#" },
  //           { name: "Full Nelson", href: "#" },
  //           { name: "My Way", href: "#" },
  //         ],
  //       },
  //     ],
  //   },
  // ],
  pages: [
    { name: "Home", href: "/" },
    // { name: "Categories", href: "/categories" },
    { name: "Categories", href: "/products" },
    { name: "Contact Us", href: "/contact" },
    { name: "FAQ’S", href: "/faq" },

  ],
};

// function classNames(...classes) {
//   return classes.filter(Boolean).join(" ");
// }

const products = [
  {
    id: 1,
    name: "Throwback Hip Bag",
    href: "#",
    color: "Salmon",
    imageSrc: "F:/ecommerce-janelle/ecommerce-small-store/src/assets/img/img1.jpg",
    imageAlt:
      "Salmon orange fabric pouch with match zipper, gray zipper pull, and adjustable hip belt.",
  },
  {
    id: 2,
    name: "Medium Stuff Satchel",
    href: "#",
    color: "Blue",
    imageSrc: "F:/ecommerce-janelle/ecommerce-small-store/src/assets/img/img2.jpg",
    imageAlt:
      "Front of satchel with blue canvas body, black straps and handle, drawstring top, and front zipper pouch.",
  },
];

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white">
      {/* Mobile menu */}
      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-40 lg:hidden" onClose={setOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 z-40 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl">
                <div className="flex px-4 pt-5 pb-2">
                  <button
                    type="button"
                    className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>

                {/* Links */}
                {/* Search */}
                <div className="space-y-6 border-t border-gray-200 py-6 px-4">
                  {/* <a href="#" className="p-2 text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Search</span>
                    <MagnifyingGlassIcon
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </a> */}

                  {/* <div className="relative mx-auto text-gray-600 lg:block hidden"> */}
                  <input
                    className="border-2 border-gray-300 bg-white h-10 pl-2 pr-8 rounded-lg text-sm focus:outline-none"
                    type="search"
                    name="search"
                    placeholder="Search"
                  />
                  {/* <button
                    type="submit"
                    className="absolute right-0 top-0 mt-3 mr-2"
                  >
                    <MagnifyingGlassIcon
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </button> */}
                  {/* </div> */}
                </div>

                <div className="space-y-6 border-t border-gray-200 py-6 px-4">
                  {navigation.pages.map((page) => (
                    <div key={page.name} className="flow-root">
                      <a
                        href={page.href}
                        className="-m-2 block p-2 font-medium text-gray-900"
                      >
                        {page.name}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="space-y-6 border-t border-gray-200 py-6 px-4">
                  <div className="flow-root">
                    <a
                      href="/login"
                      className="-m-2 block p-2 font-medium text-gray-900"
                    >
                      Sign in
                    </a>
                  </div>
                  <div className="flow-root">
                    <a
                      href="#"
                      className="-m-2 block p-2 font-medium text-gray-900"
                    >
                      Create account
                    </a>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      <header className="relative bg-white">
        <p className="flex h-10 items-center justify-center bg-indigo-600 px-4 text-sm font-medium text-white sm:px-6 lg:px-8">
          Get free delivery on orders over $100
        </p>

        <nav
          aria-label="Top"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="border-b border-gray-200">
            <div className="flex h-16 items-center">
              <button
                type="button"
                className="rounded-md bg-white p-2 text-gray-400 lg:hidden"
                onClick={() => setOpen(true)}
              >
                <span className="sr-only">Open menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>

              {/* Logo */}
              <div className="ml-4 flex lg:ml-0">
                <a href="/">
                  <span className="sr-only">Your Company</span>
                  <img
                    className="w-auto max-h-16"
                    src={logo}
                    alt="janelle store"
                  />
                </a>
              </div>

              {/* Flyout menus */}
              <Popover.Group className="hidden lg:ml-8 lg:block lg:self-stretch">
                <div className="flex h-full space-x-8">
                  {navigation.pages.map((page) => (
                    <a
                      key={page.name}
                      href={page.href}
                      className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      {page.name}
                    </a>
                  ))}
                </div>
              </Popover.Group>

              <div className="ml-auto flex items-center">
                <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                  <a
                    href="login"
                    className="text-sm font-medium text-gray-700 hover:text-gray-800"
                  >
                    Sign in
                  </a>
                  <span className="h-6 w-px bg-gray-200" aria-hidden="true" />
                  <a
                    href="signup"
                    className="text-sm font-medium text-gray-700 hover:text-gray-800"
                  >
                    Create account
                  </a>
                </div>

                {/* Cart */}
                <Popover className="ml-4 flow-root text-sm lg:relative lg:ml-8">
                  <Popover.Button className="group -m-2 flex items-center p-2">
                    <ShoppingCartIcon
                      className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                      aria-hidden="true"
                    />
                    {/* <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                      0
                    </span> */}
                    <span className="sr-only">items in cart, view bag</span>
                  </Popover.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <Popover.Panel className="z-50 absolute inset-x-0 top-16 mt-px bg-white pb-6 shadow-lg sm:px-2 lg:top-full lg:left-auto lg:right-0 lg:mt-3 lg:-mr-1.5 lg:w-80 lg:rounded-lg lg:ring-1 lg:ring-black lg:ring-opacity-5">
                      <h2 className="sr-only">Shopping Cart</h2>

                      <form className="mx-auto max-w-2xl px-4">
                        <ul role="list" className="divide-y divide-gray-200">
                          {products.map((product) => (
                            <li
                              key={product.id}
                              className="flex items-center py-6"
                            >
                              <img
                                src={product.imageSrc}
                                alt={product.imageAlt}
                                className="h-16 w-16 flex-none rounded-md border border-gray-200"
                              />
                              <div className="ml-4 flex-auto">
                                <h3 className="font-medium text-gray-900">
                                  <a href={product.href}>{product.name}</a>
                                </h3>
                                <p className="text-gray-500">{product.color}</p>
                              </div>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="submit"
                          className="w-full rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50"
                        >
                          Checkout
                        </button>

                        <p className="mt-6 text-center">
                          <a
                            href="shopping-cart"
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                          >
                            VIEW CART
                          </a>
                        </p>
                      </form>
                    </Popover.Panel>
                  </Transition>
                </Popover>

                {/* Wishlist */}
                <Popover className="ml-4 flow-root text-sm lg:relative lg:ml-8">
                  <Popover.Button className="group -m-2 flex items-center p-2">
                    <HeartIcon
                      className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                      aria-hidden="true"
                    />
                    {/* <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                      0
                    </span> */}
                    <span className="sr-only">items in cart, view bag</span>
                  </Popover.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <Popover.Panel className="z-50 absolute inset-x-0 top-16 mt-px bg-white pb-6 shadow-lg sm:px-2 lg:top-full lg:left-auto lg:right-0 lg:mt-3 lg:-mr-1.5 lg:w-80 lg:rounded-lg lg:ring-1 lg:ring-black lg:ring-opacity-5">
                      <h2 className="sr-only">Wishlist</h2>

                      <form className="mx-auto max-w-2xl px-4">
                        <ul role="list" className="divide-y divide-gray-200">
                          {products.map((product) => (
                            <li
                              key={product.id}
                              className="flex items-center py-6"
                            >
                              <img
                                src={product.imageSrc}
                                alt={product.imageAlt}
                                className="h-16 w-16 flex-none rounded-md border border-gray-200"
                              />
                              <div className="ml-4 flex-auto">
                                <h3 className="font-medium text-gray-900">
                                  <a href={product.href}>{product.name}</a>
                                </h3>
                                <p className="text-gray-500">{product.color}</p>
                              </div>
                            </li>
                          ))}
                        </ul>

                      </form>
                    </Popover.Panel>
                  </Transition>
                </Popover>

                {/* Compare */}

                {/* <Popover className="ml-4 flow-root text-sm lg:relative lg:ml-8">
                  <Popover.Button className="group -m-2 flex items-center p-2">
                    <ArrowPathIcon
                      className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                      aria-hidden="true"
                    /> */}
                    {/* <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                      0
                    </span> */}
                    {/* <span className="sr-only">items in cart, view bag</span> */}
                  {/* </Popover.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <Popover.Panel className="z-50 absolute inset-x-0 top-16 mt-px bg-white pb-6 shadow-lg sm:px-2 lg:top-full lg:left-auto lg:right-0 lg:mt-3 lg:-mr-1.5 lg:w-80 lg:rounded-lg lg:ring-1 lg:ring-black lg:ring-opacity-5"> */}
                      {/* <h2 className="sr-only">Shopping Cart</h2>

                      <form className="mx-auto max-w-2xl px-4">
                        <ul role="list" className="divide-y divide-gray-200">
                          {products.map((product) => (
                            <li
                              key={product.id}
                              className="flex items-center py-6"
                            >
                              <img
                                src={product.imageSrc}
                                alt={product.imageAlt}
                                className="h-16 w-16 flex-none rounded-md border border-gray-200"
                              />
                              <div className="ml-4 flex-auto">
                                <h3 className="font-medium text-gray-900">
                                  <a href={product.href}>{product.name}</a>
                                </h3>
                                <p className="text-gray-500">{product.color}</p>
                              </div>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="submit"
                          className="w-full rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50"
                        >
                          Checkout
                        </button>

                        <p className="mt-6 text-center">
                          <a
                            href="#"
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                          >
                            View Shopping Bag
                          </a>
                        </p>
                      </form> */}
                    {/* </Popover.Panel>
                  </Transition>
                </Popover> */}

                {/* Search */}
                <div className="flex lg:ml-6">
                  {/* <a href="#" className="p-2 text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Search</span>
                    <MagnifyingGlassIcon
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </a> */}

                  <div className="relative mx-auto text-gray-600 lg:block hidden">
                    <input
                      className="border-2 border-gray-300 bg-white h-10 pl-2 pr-8 rounded-lg text-sm focus:outline-none"
                      type="search"
                      name="search"
                      placeholder="Search"
                    />
                    <button
                      type="submit"
                      className="absolute right-0 top-0 mt-3 mr-2"
                    >
                      <MagnifyingGlassIcon
                        className="h-6 w-6"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
