    var idleTime = 0;
    var interval;
    $(document).ready(function () {
        // Increment the idle time counter every 10 seconds 
        var idleInterval = setInterval(timerIncrement, 10000); // 10 seconds

        // Zero the idle timer on mouse movement.
        $(document).mousemove(function (e) {
            idleTime = 0;
            $('#timerOuter').hide();
        });
        $(document).keypress(function (e) {
            idleTime = 0;
            $('#timerOuter').hide();
        });
        
        $(document).bind('touchmove', function(e) {
         idleTime = 0;
         $('#timerOuter').hide();
       });
          
        $("#stilExplore").click(function() {
            idleTime = 0;
            $('#timerOuter').hide();
        });    
    });

    function timerIncrement() {
        idleTime = idleTime + 1;
        if(idleTime==6)
        {
            var counter = 60;
            interval = setInterval(function() {
            counter--;
           if (counter <= 0) {
             clearInterval(interval);
             $('#time_count').html("0");  
              return;
            }else{
         	$('#time_count').html(counter);
             }
            }, 1000);
            $('#timerOuter').show();
        }
        
        
        else if (idleTime == 12) { // 2 minutes
            window.location.href = 'index.html';
        }
        
        $(document).mousemove(function (e) {
            $('#time_count').html('60');
            clearInterval(interval);
        });
        
        $(document).keypress(function (e) {
            $('#time_count').html('60');
            clearInterval(interval);
        });
        
        $(document).bind('touchmove', function(e) {
            $('#time_count').html('60');
         clearInterval(interval);
       });
       
       $( "#stilExplore" ).click(function() {
           $('#time_count').html('60');
           clearInterval(interval);
        });
        
        
    }