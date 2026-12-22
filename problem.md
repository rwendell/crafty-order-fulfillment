# Take-Home Prompt

### Background

As part of our daily system operations we have a background job that creates orders based on order templates. Every day the job runs and adds any available inventory to the order. At Crafty we prioritize fulfillment but sometimes we run out of stock of a particular item. In order to achieve a better fulfillment rate we want to set up the idea of a “product chain”, which allows us to grab another product to replace any out of stock products on these orders. The procurement team at Crafty sets up these product chains to make sure we have similar products as a backup.

### Expectations

Please do not spend more than 90 minutes before your interview preparing for this prompt. You may bring to the interview any diagrams, pseudo code, questions or other materials to assist you with the discussion and prompt questions. You can use whatever programming language you are most comfortable with but we’re looking for code that is clean, readable, performant, and maintainable. We’re also looking to evaluate your ability to walk us through your solution, clearly explaining the decisions you had to make.

**Using AI tools:** You’re welcome to use AI coding assistants (such as Claude, ChatGPT, Copilot or Cursor) on this prompt. It’s how our team works every day. If you do, please bring every prompt you used to the technical interview, either as an exported conversation or copied into a document, so we can review them together. We’ll ask how you used AI, what it got right or wrong, and what you changed. You should be able to explain every line of your solution and make a small change to it during the interview. The 90-minute limit includes any time spent working with AI tools. If you didn’t use AI, just let us know.

Candidates are required to send their completed solution via email to hiring@craftydelivers.com at least 24 hours prior to the final round interview. The team will review your work and prepare follow-up questions to assess your technical skills.

### Prompt

**Problem:**

Create a function to optimize order fulfillment for a company like Crafty. Given a recurring order with specific product quantities, current inventory levels, and defined product substitution chains, the function should determine the optimal product mix to fulfill the order.

**Inputs:**

* `order`: A map/dictionary containing product names as keys and required quantities as values.  
* `inventory`: A map/dictionary containing product names as keys and available quantities as values.  
* `product_chains`: A map/dictionary where keys are primary products and values are lists of potential substitute products.

**Output:**

* A tuple containing:  
  * `fulfilled_order`: A map/dictionary indicating the quantities of fulfilled products (including substitutes).  
  * `updated_inventory`: A map/dictionary representing the updated inventory levels after fulfilling the order.

**Constraints:**

* Prioritize fulfilling the original order products.  
* Utilize substitute products only when necessary.  
* Consider potential optimization strategies for large-scale implementations.

**Example:**

```py
order = {'Lime LaCroix': 20, 'Cheetos': 10}
inventory = {'Lime LaCroix': 14, 'Cheetos': 1, 'Lemon LaCroix': 15, 'Fritos': 20}
product_chains = {'Lime LaCroix': ['Lemon LaCroix'], 'Cheetos': ['Fritos']}

fulfilled_order, updated_inventory = fulfill_order(order, inventory, product_chains)
```

**Additional Considerations:**

* Handle cases where multiple substitute products are available for a single primary product.  
* Implement error handling for invalid inputs or insufficient inventory.

### Additional Challenge

Consider how you would model the related entities for this problem (orders, chains, and inventory). No need to submit a solution for this but be prepared to speak to how you would think about modeling these things.
