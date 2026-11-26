<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>POS Cart System</title>
</head>

<body class="bg-gray-100 text-slate-800 min-h-screen">

    <!-- Header -->
    <header class="bg-white border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <h1 class="text-lg sm:text-2xl font-bold text-slate-900">
                POS Cart System
            </h1>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">
                Product management and billing
            </p>
        </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto p-4 sm:p-6">

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">

            <!-- Products Section -->
            <section class="lg:col-span-2">

                <div class="mb-5">
                    <h2 class="text-lg sm:text-xl font-bold text-slate-800">
                        Available Products
                    </h2>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1">
                        Choose products and add them to your cart
                    </p>
                </div>

                <div id="product-list"
                    class="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
                </div>

            </section>

            <!-- Cart Section -->
            <section class="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 h-fit">

                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-base sm:text-xl font-semibold">
                        Shopping Cart
                    </h2>
                    <span class="text-xs sm:text-sm text-slate-500">
                        Your items
                    </span>
                </div>

                <!-- Cart Items -->
                <div id="cart-list" class="space-y-3">
                    <p id="cart-empty" class="text-sm text-slate-400 text-center py-6">
                        Your cart is empty
                    </p>
                </div>

                <hr class="my-4 border-slate-200">

                <!-- Checkout Form -->
                <form id="checkout-form" class="space-y-4">

                    <!-- Hidden Cart Data -->
                    <input type="hidden" name="cart" id="cart-data">

                    <!-- Bill Summary -->
                    <div class="space-y-3 text-sm">

                        <!-- Subtotal -->
                        <div class="flex justify-between">
                            <span class="text-slate-500">Subtotal</span>
                            <span id="subtotal" class="font-medium">৳0</span>
                        </div>

                        <!-- Discount -->
                        <!-- Discount -->
                        <div>
                            <div class="flex items-center gap-4 mb-2">
                                <label class="flex items-center gap-1">
                                    <input type="radio" name="discount-type" value="percentage" checked>
                                    Percentage (%)
                                </label>

                                <label class="flex items-center gap-1">
                                    <input type="radio" name="discount-type" value="flat">
                                    Flat (৳)
                                </label>
                            </div>

                            <input
                                type="number"
                                id="discount"
                                name="discount"
                                min="0"
                                step="1"
                                value="0"
                                placeholder="Enter discount"
                                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                        </div>

                        <hr class="border-slate-200">

                        <!-- Total -->
                        <div class="flex justify-between items-center ">
                            <span class="font-semibold text-slate-800">
                                Total Amount
                            </span>

                            <span id="total" class="text-xl font-bold text-indigo-600">
                                ৳0
                            </span>
                        </div>

                    </div>

                    <!-- Checkout Button -->
                    <button
                        type="submit"
                        id="checkout-btn"
                        class="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white rounded-lg py-3 text-sm font-semibold transition">
                        Complete Sale
                    </button>

                    <!-- Checkout Message -->
                    <p id="checkout-message" class="text-sm text-center" role="status"></p>

                </form>

            </section>

        </div>

    </main>

    <script src="app.js"></script>

</body>

</html>