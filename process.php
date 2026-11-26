
<?php

header("Content-Type: application/json");

// GET: Fetch product list
if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $productJson = file_get_contents("products.json");

    echo $productJson;
    exit;
}


// POST: Process checkout
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Receive JSON data
    $requestData = json_decode(file_get_contents("php://input"), true);

    // Validate request data
    if (!is_array($requestData)) {
        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Invalid request data"
        ]);
        exit;
    }

    $cart = $requestData["cart"] ?? [];
    $discount = $requestData["discount"] ?? 0;

    // Validate cart
    if (!is_array($cart) || empty($cart)) {
        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Cart is empty"
        ]);
        exit;
    }

    // Validate discount
    if (!is_numeric($discount) || $discount < 0 || $discount > 100) {
        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Invalid discount percentage"
        ]);
        exit;
    }

    // Read original product data
    $productJson = file_get_contents("products.json");
    $products = json_decode($productJson, true);

    if (!is_array($products)) {
        http_response_code(500);

        echo json_encode([
            "success" => false,
            "message" => "Unable to load products"
        ]);
        exit;
    }

    $subtotal = 0;

    // Calculate subtotal using original product prices
    foreach ($cart as $cartItem) {

        if (
            !isset($cartItem["id"]) ||
            !isset($cartItem["quantity"]) ||
            !is_numeric($cartItem["id"]) ||
            !is_numeric($cartItem["quantity"]) ||
            (int) $cartItem["quantity"] <= 0
        ) {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Invalid cart item"
            ]);
            exit;
        }

        $productFound = false;

        foreach ($products as $product) {

            if ($product["id"] == $cartItem["id"]) {

                $subtotal += $product["price"] * (int) $cartItem["quantity"];

                $productFound = true;
                break;
            }
        }

        if (!$productFound) {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Product not found"
            ]);
            exit;
        }
    }

    // Calculate discount
    $discount = (float) $discount;

    $discountAmount = ($subtotal * $discount) / 100;

    // Calculate final total
    $total = $subtotal - $discountAmount;

    // Send checkout response
    echo json_encode([
        "success" => true,
        "message" => "Checkout calculated successfully",
        "subtotal" => $subtotal,
        "discountPercentage" => $discount,
        "discountAmount" => $discountAmount,
        "total" => $total
    ]);

    exit;
}


// Handle unsupported request methods
http_response_code(405);

echo json_encode([
    "success" => false,
    "message" => "Method not allowed"
]);

?>
